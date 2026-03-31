const request = require('supertest')
const app = require('../src/practice_api')

describe('Create New User', function () {
    let token;
    beforeAll(async function () {
        const res = await request(app)
            .post('/login')
            .send({
                username: 'admin',
                password: 'password'
            });
        token = res.body.token;
    });

    test('New User Created', async function () {
        const res = await request(app)
            .post('/users')
            .send({
                name: 'sushil',
                email: 'sushil@test.com',
                gender: 'male'
            })
            .set('Authorization', `Bearer ${token}`)

        expect(res.status).toBe(201);
        expect(res.body).toHaveProperty('id');
        expect(res.body).toHaveProperty('name');
        expect(res.body).toHaveProperty('email');
        expect(res.body).toHaveProperty('gender');
        // console.log('New User:\n', res.body)
    });

    test('New User with no name', async function () {
        const res = await request(app)
            .post('/users')
            .send({
                email: 'sushil@test.com',
                gender: 'male'
            })
            .set('Authorization', `Bearer ${token}`)

        expect(res.status).toBe(400);
        expect(res.body).toHaveProperty('message');
        expect(res.body.message).toBe('name, email and gender required');
    });
    test('New User with no email', async function () {
        const res = await request(app)
            .post('/users')
            .send({
                email: 'sushil@test.com',
                gender: 'male'
            })
            .set('Authorization', `Bearer ${token}`)

        expect(res.status).toBe(400);
        expect(res.body).toHaveProperty('message');
        expect(res.body.message).toBe('name, email and gender required');
    });
})