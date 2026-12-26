
const request = require('supertest');
const jwt = require('jsonwebtoken');
const app = require('../app');

describe('Heritage Visitor Analytics API Tests', () => {

  // Test 1: Check API welcome message
  test('GET / should return API running message', async () => {
    const response = await request(app).get('/');

    expect(response.statusCode).toBe(200);
    expect(response.text).toBe(
      'Heritage Visitor Analytics API is running'
    );
  });

  // Test 2: Check missing token
  test('Protected route should reject missing token', async () => {
    const response = await request(app).get('/api/protected');

    expect(response.statusCode).toBe(401);
    expect(response.body.message).toBe(
      'Access denied. No token provided.'
    );
  });

  // Test 3: Check invalid token
  test('Protected route should reject invalid token', async () => {
    const response = await request(app)
      .get('/api/protected')
      .set('Authorization', 'Bearer invalidtoken');

    expect(response.statusCode).toBe(401);
    expect(response.body.message).toBe(
      'Invalid or expired token'
    );
  });

  // Test 4: Check valid token
  test('Protected route should accept valid token', async () => {
    const token = jwt.sign(
      { userId: 'test-user-123' },
      process.env.JWT_SECRET
    );

    const response = await request(app)
      .get('/api/protected')
      .set('Authorization', `Bearer ${token}`);

    expect(response.statusCode).toBe(200);
    expect(response.body.userId).toBe('test-user-123');
  });

  // Test 5: Check unknown route
  test('Unknown route should return 404', async () => {
    const response = await request(app).get('/unknown-route');

    expect(response.statusCode).toBe(404);
  });

});