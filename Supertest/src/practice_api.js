const express = require('express');
const jwt = require('jsonwebtoken');

const app = express();
app.use(express.json());

const SECRET = "testsecret";

let users = [
  { id: 1, name: "John", email: "john@test.com", gender: "male"},
  { id: 2, name: "Jane", email: "jane@test.com", gender: "female"},
  { id: 3, name: "Adele", email: "adele@test.com", gender: "female"},
  { id: 4, name: "Jackson", email: "jackson@test.com", gender: "male"},
  { id: 5, name: "Frankie", email: "frankie@test.com", gender: "others"}
];


// LOGIN
app.post('/login', (req, res) => {

  const { username, password } = req.body;

  if (username === "admin" && password === "password") {

    const token = jwt.sign({ user: "admin" }, SECRET);

    return res.status(200).json({
      message: "login successful",
      token
    });

  }

  return res.status(401).json({
    message: "invalid credentials"
  });

});


// AUTH MIDDLEWARE
function auth(req, res, next) {

  const header = req.headers.authorization;

  if (!header) {
    return res.status(401).json({ message: "token required" });
  }

  const token = header.split(" ")[1];

  try {
    jwt.verify(token, SECRET);
    next();
  } catch {
    return res.status(403).json({ message: "invalid token" });
  }

}


// GET USERS
app.get('/users', auth, (req, res) => {

  res.status(200).json(users);

});


// GET USER BY ID
app.get('/users/:id', auth, (req, res) => {

  const user = users.find(u => u.id == req.params.id);

  if (!user) {
    return res.status(404).json({ message: "user not found" });
  }

  res.status(200).json(user);

});


// CREATE USER
app.post('/users', auth, (req, res) => {

  const { name, email, gender } = req.body;

  if (!name || !email || !gender) {
    return res.status(400).json({ message: "name, email and gender required" });
  }

  const newUser = {
    id: users.length + 1,
    name,
    email,
    gender
  };

  users.push(newUser);

  res.status(201).json(newUser);

});


// UPDATE USER
app.patch('/users/:id', auth, (req, res) => {

  const user = users.find(u => u.id == req.params.id);

  if (!user) {
    return res.status(404).json({ message: "user not found" });
  }

  Object.assign(user, req.body);

  res.status(200).json(user);

});


// DELETE USER
app.delete('/users/:id', auth, (req, res) => {

  const index = users.findIndex(u => u.id == req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "user not found" });
  }

  users.splice(index, 1);

  res.status(200).json({ message: "user deleted" });

});

module.exports = app;