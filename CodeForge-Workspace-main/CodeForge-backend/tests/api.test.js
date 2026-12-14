import { test, describe, it, after } from 'node:test';
import assert from 'node:assert/strict';
import User from '../models/User.js';
import Problem from '../models/Problem.js';
import Contest from '../models/Contest.js';
import Discussion from '../models/Discussion.js';
import StudyPlan from '../models/StudyPlan.js';
import { AppError, errorHandler } from '../middleware/error.middleware.js';
import { app } from '../server.js';

describe('CodeForge Backend Unit & Integration Tests (Semester 2 Syllabus Compliance)', () => {

  describe('1. Mongoose Schema, Virtuals, and Statics (Syllabus: MongoDB & Mongoose)', () => {
    it('User schema should compute virtual "userHandle" from email correctly', () => {
      const user = new User({
        fullName: 'John Doe',
        email: 'john.doe@codeforge.io',
        streak: 5,
      });

      assert.equal(user.userHandle, '@john.doe');
      assert.equal(user.streak, 5);
      assert.equal(user.contestRating, 1500);
      assert.equal(user.globalRank, 'Unranked');
    });

    it('User schema should expose static method findActiveStreakers', () => {
      assert.equal(typeof User.findActiveStreakers, 'function');
      const query = User.findActiveStreakers(5);
      // Verify query filter
      assert.deepEqual(query.getFilter(), { streak: { $gte: 5 } });
    });

    it('Problem model should define required indexes, fields and schema options', () => {
      assert.ok(Problem.schema.path('title'));
      assert.ok(Problem.schema.path('slug'));
      assert.ok(Problem.schema.path('difficulty'));
      assert.ok(Problem.schema.path('topics'));
      assert.ok(Problem.schema.path('testCases'));
      assert.equal(Problem.schema.path('slug').options.unique, true);
    });

    it('Contest model should define required fields and default statuses', () => {
      assert.ok(Contest.schema.path('title'));
      assert.ok(Contest.schema.path('slug'));
      assert.ok(Contest.schema.path('startTime'));
      assert.ok(Contest.schema.path('endTime'));
      assert.ok(Contest.schema.path('problems'));
    });
  });

  describe('2. Centralized Error Handling & Custom AppError (Syllabus: Custom Errors & Validation)', () => {
    it('AppError creates operational error with proper status and code', () => {
      const notFoundErr = new AppError('Contest not found', 404);
      assert.equal(notFoundErr.message, 'Contest not found');
      assert.equal(notFoundErr.statusCode, 404);
      assert.equal(notFoundErr.status, 'fail');
      assert.equal(notFoundErr.isOperational, true);

      const serverErr = new AppError('Database connection lost', 500);
      assert.equal(serverErr.statusCode, 500);
      assert.equal(serverErr.status, 'error');
    });

    it('errorHandler middleware formats operational AppError into standard JSON', () => {
      const err = new AppError('Invalid submission syntax', 400);
      let capturedStatus = 0;
      let capturedBody = null;

      const mockRes = {
        status(code) {
          capturedStatus = code;
          return this;
        },
        json(body) {
          capturedBody = body;
        },
      };

      errorHandler(err, {}, mockRes, () => {});

      assert.equal(capturedStatus, 400);
      assert.equal(capturedBody.success, false);
      assert.equal(capturedBody.message, 'Invalid submission syntax');
    });

    it('errorHandler middleware normalizes Mongoose CastError', () => {
      const castError = new Error('Argument passed in must be a single String of 12 bytes');
      castError.name = 'CastError';
      castError.path = '_id';
      castError.value = 'invalid_id_format';

      let capturedStatus = 0;
      let capturedBody = null;

      const mockRes = {
        status(code) {
          capturedStatus = code;
          return this;
        },
        json(body) {
          capturedBody = body;
        },
      };

      errorHandler(castError, {}, mockRes, () => {});

      assert.equal(capturedStatus, 404);
      assert.equal(capturedBody.success, false);
      assert.match(capturedBody.message, /Resource not found with invalid id/);
    });
  });

  describe('3. Express Route Mounting & API Surface (Syllabus: Full Stack Integration)', () => {
    it('Express app mounts all 5 core CodeForge API routes', () => {
      const registeredRoutes = [];

      app._router.stack.forEach((layer) => {
        if (layer.route) {
          registeredRoutes.push(layer.route.path);
        } else if (layer.name === 'router' && layer.regexp) {
          registeredRoutes.push(layer.regexp.toString());
        }
      });

      // Verify mounting of domain route patterns
      const routesStr = registeredRoutes.join(' ');
      assert.ok(routesStr.includes('problem'), 'Expected problem routes to be mounted');
      assert.ok(routesStr.includes('submission'), 'Expected submission routes to be mounted');
      assert.ok(routesStr.includes('contest'), 'Expected contest routes to be mounted');
      assert.ok(routesStr.includes('discussion'), 'Expected discussion routes to be mounted');
      assert.ok(routesStr.includes('study-plan'), 'Expected study-plans routes to be mounted');
    });
  });

  after(() => {
    setTimeout(() => process.exit(0), 100);
  });
});
