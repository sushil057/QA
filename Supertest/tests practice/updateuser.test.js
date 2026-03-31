const request = require('supertest')
const app = require('../src/practice_api')

describe('Update User', function() {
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

    test('Update an existing user', async function() {
        const id =2;
        const res = await request(app)
        .patch(`/users/${id}`)
        .send({
            name: 'Sushil'
        })
        .set('Authorization', `Bearer ${token}`);

        expect(res.status).toBe(200);
        // console.log('Updated data: ', res.body);
        expect(res.body).toHaveProperty('id');
        expect(res.body).toHaveProperty('name');
        expect(res.body.name).toBe('Sushil');
        expect(res.body).toHaveProperty('email');
        expect(res.body).toHaveProperty('gender');
    });


    test('Update non existing user', async function() {
        const id = 12;
        const res = await request(app)
        .patch(`/users/${id}`)
        .send({
            name: 'New user'
        })
        .set('Authorization', `Bearer ${token}`);

        expect(res.status).toBe(404);
        expect(res.body).toHaveProperty('message');
        expect(res.body.message).toBe('user not found');
    });

    test('Update user without token', async function() {
        const id = 12;
        const res = await request(app)
        .patch(`/users/${id}`)
        .send({
            name: 'New user'
        })

        expect(res.status).toBe(401);
        expect(res.body).toHaveProperty('message');
        expect(res.body.message).toBe('token required');
    });
})