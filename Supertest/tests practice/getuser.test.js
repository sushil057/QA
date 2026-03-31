const request = require('supertest')
const app = require('../src/practice_api')

describe('Get User details', function() {
    let token;
    beforeAll(async function() {
        const res = await request(app)
        .post('/login')
        .send({
            username: 'admin',
            password: 'password'
        });
        token = res.body.token;
    });
    
    test('Get list of all users', async function(){
        const res = await request(app)
        .get('/users')
        .set('Authorization', `Bearer ${token}`)

        expect(res.status).toBe(200);
        expect(res.body[0]).toHaveProperty('id');
        expect(res.body[0]).toHaveProperty('name');
        expect(res.body[0]).toHaveProperty('email');
        expect(res.body[0]).toHaveProperty('gender');

        expect(typeof(res.body)).toBe('object');
        expect(typeof(res.body[0].id)).toBe('number');
        expect(typeof(res.body[0].name)).toBe('string');
        expect(typeof(res.body[0].email)).toBe('string');
        expect(typeof(res.body[0].gender)).toBe('string');

        // console.log('Response\n',res.body.slice(0,3));

    });

    test('Get user by id', async function() {
        const id = 3;
        const res = await request(app)
        .get(`/users/${id}`)
        .set('Authorization', `Bearer ${token}`)
        expect(res.status).toBe(200);
        expect(res.body).toHaveProperty('id', 3);
        expect(res.body).toHaveProperty('name', 'Adele');
        expect(res.body).toHaveProperty('email', 'adele@test.com');
        expect(res.body).toHaveProperty('gender', 'female');

    });

    test('Get user request with invalid id', async function() {
        const id = 9;
        const res = await request(app)
        .get(`/users/${id}`)
        .set('Authorization', `Bearer ${token}`)

        expect(res.status).toBe(404)
        expect(res.body).toBeDefined();
        expect(res.body).toHaveProperty('message');
        expect(res.body.message).toBe('user not found');
    })
})