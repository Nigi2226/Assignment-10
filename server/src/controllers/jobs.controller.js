import { ObjectId } from 'mongodb';
import { getCollection } from '../lib/mongo.js';
import { HttpError, assert } from '../utils/httpError.js';

const JOBS_COLLECTION = 'jobs';
const ACCEPTED_COLLECTION = 'acceptedTasks';

function parseLimit(limit, defaultValue = 0) {
  const parsed = Number.parseInt(limit ?? defaultValue, 10);
  if (Number.isNaN(parsed) || parsed < 0) {
    return defaultValue;
  }
  return parsed;
}

function parsePage(page) {
  const parsed = Number.parseInt(page ?? 1, 10);
  if (Number.isNaN(parsed) || parsed < 1) {
    return 1;
  }
  return parsed;
}

export async function listJobs(req, res, next) {
  try {
    const jobsCollection = await getCollection(JOBS_COLLECTION);
    const { category, userEmail, sort = 'desc', limit, page } = req.query;

    const query = {};
    if (category) {
      query.category = category;
    }
    if (userEmail) {
      query.userEmail = userEmail;
    }

    const sortDirection = sort === 'asc' ? 1 : -1;
    const limitValue = parseLimit(limit);
    const pageValue = parsePage(page);
    const skipValue =
      limitValue > 0 ? Math.max(0, (pageValue - 1) * limitValue) : 0;

    const cursor = jobsCollection
      .find(query)
      .sort({ postedAt: sortDirection })
      .skip(skipValue);

    if (limitValue > 0) {
      cursor.limit(limitValue);
    }

    const data = await cursor.toArray();
    const total = await jobsCollection.countDocuments(query);

    return res.json({
      success: true,
      data,
      pagination: {
        total,
        page: pageValue,
        limit: limitValue,
      },
    });
  } catch (error) {
    return next(error);
  }
}

export async function listLatestJobs(req, res, next) {
  try {
    const jobsCollection = await getCollection(JOBS_COLLECTION);
    const limit = parseLimit(req.query.limit, 6) || 6;
    const data = await jobsCollection
      .find({})
      .sort({ postedAt: -1 })
      .limit(limit)
      .toArray();

    return res.json({
      success: true,
      data,
    });
  } catch (error) {
    return next(error);
  }
}

export async function listMyJobs(req, res, next) {
  try {
    const jobsCollection = await getCollection(JOBS_COLLECTION);
    const email = req.user?.email;
    assert(email, 401, 'Authenticated user email not found');

    const data = await jobsCollection
      .find({ userEmail: email })
      .sort({ postedAt: -1 })
      .toArray();

    return res.json({
      success: true,
      data,
    });
  } catch (error) {
    return next(error);
  }
}

export async function getJobById(req, res, next) {
  try {
    const jobsCollection = await getCollection(JOBS_COLLECTION);
    const { jobId } = req.params;
    assert(ObjectId.isValid(jobId), 400, 'Invalid job id');

    const job = await jobsCollection.findOne({ _id: new ObjectId(jobId) });
    assert(job, 404, 'Job not found');

    return res.json({
      success: true,
      data: job,
    });
  } catch (error) {
    return next(error);
  }
}

function validateJobPayload(payload) {
  const requiredFields = [
    'title',
    'postedBy',
    'category',
    'summary',
    'coverImage',
    'userEmail',
  ];

  requiredFields.forEach((field) => {
    assert(
      payload[field] && typeof payload[field] === 'string' && payload[field].trim(),
      400,
      `${field} is required`,
    );
  });

  if (payload.summary.length > 600) {
    throw new HttpError(400, 'Summary must be 600 characters or fewer');
  }
}

export async function createJob(req, res, next) {
  try {
    const jobsCollection = await getCollection(JOBS_COLLECTION);
    const payload = req.body ?? {};
    validateJobPayload(payload);

    assert(
      req.user?.email === payload.userEmail,
      403,
      'You can only create jobs with your authenticated email',
    );

    const now = new Date();
    const jobDocument = {
      title: payload.title.trim(),
      postedBy: payload.postedBy.trim(),
      category: payload.category.trim(),
      summary: payload.summary.trim(),
      coverImage: payload.coverImage.trim(),
      userEmail: payload.userEmail.trim().toLowerCase(),
      budget: payload.budget ? Number(payload.budget) : undefined,
      location: payload.location || null,
      postedAt: now,
      updatedAt: now,
    };

    const insertResult = await jobsCollection.insertOne(jobDocument);
    const job = await jobsCollection.findOne({ _id: insertResult.insertedId });

    return res.status(201).json({
      success: true,
      data: job,
    });
  } catch (error) {
    return next(error);
  }
}

export async function updateJob(req, res, next) {
  try {
    const jobsCollection = await getCollection(JOBS_COLLECTION);
    const { jobId } = req.params;
    assert(ObjectId.isValid(jobId), 400, 'Invalid job id');

    const existing = await jobsCollection.findOne({ _id: new ObjectId(jobId) });
    assert(existing, 404, 'Job not found');
    assert(
      existing.userEmail === req.user?.email,
      403,
      'You can only update jobs you created',
    );

    const payload = req.body ?? {};
    const updates = {};

    if (payload.title) updates.title = payload.title.trim();
    if (payload.postedBy) updates.postedBy = payload.postedBy.trim();
    if (payload.category) updates.category = payload.category.trim();
    if (payload.summary) updates.summary = payload.summary.trim();
    if (payload.coverImage) updates.coverImage = payload.coverImage.trim();

    assert(Object.keys(updates).length > 0, 400, 'No fields provided to update');

    updates.updatedAt = new Date();

    await jobsCollection.updateOne(
      { _id: existing._id },
      {
        $set: updates,
      },
    );

    const job = await jobsCollection.findOne({ _id: existing._id });

    return res.json({
      success: true,
      data: job,
    });
  } catch (error) {
    return next(error);
  }
}

export async function deleteJob(req, res, next) {
  try {
    const jobsCollection = await getCollection(JOBS_COLLECTION);
    const acceptedCollection = await getCollection(ACCEPTED_COLLECTION);
    const { jobId } = req.params;
    assert(ObjectId.isValid(jobId), 400, 'Invalid job id');

    const existing = await jobsCollection.findOne({ _id: new ObjectId(jobId) });
    assert(existing, 404, 'Job not found');
    assert(
      existing.userEmail === req.user?.email,
      403,
      'You can only delete jobs you created',
    );

    await jobsCollection.deleteOne({ _id: existing._id });
    await acceptedCollection.deleteMany({ jobId: existing._id.toString() });

    return res.json({
      success: true,
      message: 'Job deleted successfully',
    });
  } catch (error) {
    return next(error);
  }
}

export async function acceptJob(req, res, next) {
  try {
    const jobsCollection = await getCollection(JOBS_COLLECTION);
    const acceptedCollection = await getCollection(ACCEPTED_COLLECTION);
    const { jobId } = req.params;

    assert(ObjectId.isValid(jobId), 400, 'Invalid job id');
    const job = await jobsCollection.findOne({ _id: new ObjectId(jobId) });
    assert(job, 404, 'Job not found');

    const workerEmail = req.user?.email;
    assert(workerEmail, 401, 'Authenticated user email not found');
    assert(
      job.userEmail !== workerEmail,
      400,
      'You cannot accept jobs you posted',
    );

    const existingAcceptance = await acceptedCollection.findOne({
      jobId: job._id.toString(),
      workerEmail,
    });

    assert(
      !existingAcceptance,
      400,
      'You have already accepted this job',
    );

    const document = {
      jobId: job._id.toString(),
      jobTitle: job.title,
      jobOwnerEmail: job.userEmail,
      jobOwnerName: job.postedBy,
      workerEmail,
      workerName: req.user?.name ?? workerEmail,
      coverImage: job.coverImage,
      summary: job.summary,
      category: job.category,
      postedAt: job.postedAt,
      acceptedAt: new Date(),
    };

    const { insertedId } = await acceptedCollection.insertOne(document);
    const acceptedTask = await acceptedCollection.findOne({ _id: insertedId });

    return res.status(201).json({
      success: true,
      data: acceptedTask,
    });
  } catch (error) {
    return next(error);
  }
}