import { ObjectId } from 'mongodb';
import { getCollection } from '../lib/mongo.js';
import { assert } from '../utils/httpError.js';

const ACCEPTED_COLLECTION = 'acceptedTasks';

export async function listAcceptedTasks(req, res, next) {
  try {
    const acceptedCollection = await getCollection(ACCEPTED_COLLECTION);
    const workerEmail = (req.query.workerEmail ?? req.user?.email)?.toLowerCase();

    assert(workerEmail, 400, 'workerEmail query parameter is required');
    assert(
      workerEmail === req.user?.email,
      403,
      'You can only view tasks you accepted',
    );

    const tasks = await acceptedCollection
      .find({ workerEmail })
      .sort({ acceptedAt: -1 })
      .toArray();

    return res.json({
      success: true,
      data: tasks,
    });
  } catch (error) {
    return next(error);
  }
}

export async function removeAcceptedTask(req, res, next) {
  try {
    const acceptedCollection = await getCollection(ACCEPTED_COLLECTION);
    const { taskId } = req.params;
    assert(ObjectId.isValid(taskId), 400, 'Invalid accepted task id');

    const existing = await acceptedCollection.findOne({
      _id: new ObjectId(taskId),
    });
    assert(existing, 404, 'Accepted task not found');
    assert(
      existing.workerEmail === req.user?.email,
      403,
      'You can only modify tasks you accepted',
    );

    await acceptedCollection.deleteOne({ _id: existing._id });

    return res.json({
      success: true,
      message: 'Accepted task removed',
    });
  } catch (error) {
    return next(error);
  }
}


