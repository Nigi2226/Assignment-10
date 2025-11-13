import admin from '../lib/firebase.js';
import { HttpError } from '../utils/httpError.js';

export async function authenticate(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.toLowerCase().startsWith('bearer ')) {
      throw new HttpError(401, 'Authentication token is required');
    }

    if (!admin?.apps?.length) {
      throw new HttpError(
        500,
        'Firebase Admin is not configured on the server. Please supply service account credentials.',
      );
    }

    const token = authHeader.split(' ')[1];
    const decoded = await admin.auth().verifyIdToken(token);
    req.user = {
      uid: decoded.uid,
      email: decoded.email,
      name: decoded.name,
      picture: decoded.picture,
    };
    return next();
  } catch (error) {
    if (error instanceof HttpError) {
      return next(error);
    }
    return next(new HttpError(401, 'Failed to authenticate request', error));
  }
}


