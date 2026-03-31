const request = require('supertest')
const app = require('../src/practice_api')

describe('Delete User', function () {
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

    test('Delete existing user', async function() {
        const id = 5
        const res = await request(app)
        .delete(`/users/${id}`)
        .set('Authorization', `Bearer ${token}`)

        expect(res.status).toBe(200);
        expect(res.body).toHaveProperty('message');
        expect(res.body.message).toBe('user deleted');
    });
    
    test('Delete non existing user', async function() {
        const id = 16
        const res = await request(app)
        .delete(`/users/${id}`)
        .set('Authorization', `Bearer ${token}`)

        expect(res.status).toBe(404);
        expect(res.body).toHaveProperty('message');
        expect(res.body.message).toBe('user not found');
    });

    test('Get deleted user', async function() {
        const id = 6
        const res = await request(app)
        .get(`/users/${id}`)
        .set('Authorization', `Bearer ${token}`)

        expect(res.status).toBe(404);
        expect(res.body).toHaveProperty('message');
        expect(res.body.message).toBe('user not found');
    });
})