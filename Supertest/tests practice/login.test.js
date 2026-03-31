const request = require('supertest')
const app = require('../src/practice_api')

describe('Login', function() {
    let token;
    test('Login Successful and Token Generated',async function() {
        const res = await request(app)
        .post('/login')
        .send({
            username: 'admin',
            password: 'password'
        });
        expect(res.status).toBe(200);
        expect(res.body).toHaveProperty('message');
        expect(res.body).toHaveProperty('token');
        expect(res.body.message).toBe('login successful');
        expect(res.body.token).toBeDefined();
        token = res.body.token;
        // console.log(res.body.token);
    });

    test('Get users details', async function() {
        const res = await request(app)
        .get('/users')
        .set('Authorization', `Bearer ${token}`);

        expect(res.status).toBe(200);
    });

    test('This login fails with an error message', async function() {
        const res = await request(app)
        .post('/login')
        .send({
            username: 'sushil',
            password: 'tiwari'
        });
        
        expect(res.status).toBe(401);
        expect(res.body).toHaveProperty('message');
        expect(res.body.message).toBe('invalid credentials');
    });

    test('Get User request with no header fails', async function() {
        const res = await request(app)
        .get('/users')
        // set no headers here

        expect(res.status).toBe(401);
        expect(res.body).toHaveProperty('message');
        expect(res.body.message).toBe('token required');
    });

    test('Invalid token fails the test', async function() {
        const token = 'somerandomtoken'
        const res = await request(app)
        .get('/users')
        .set('Authorization', `Bearer ${token}`) //somerandomtoken is the invalid token 

        expect(res.status).toBe(403);
        expect(res.body).toHaveProperty('message');
        expect(res.body.message).toBe('invalid token');
    });
});

