const request = require('supertest');
const app = require('../src/practice_api');

describe('Auth + Users API', () => {

  let token;

  test('login should return token', async () => {

    const res = await request(app)
      .post('/login')
      .send({
        username: "admin",
        password: "password"
      });

    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();

    token = res.body.token;

  });

  test('get users with token', async () => {

    const res = await request(app)
      .get('/users')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);

  });

});