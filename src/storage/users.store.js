const { randomUUID } = require('crypto');

const users = [];

function clearUsers() {
  users.length = 0;
}

function findById(id) {
  return users.find((user) => user.id === id) || null;
}

function findByEmail(email) {
  const normalized = String(email || '').trim().toLowerCase();
  return users.find((user) => user.email === normalized) || null;
}

function createUser({ email, passwordHash }) {
  const user = {
    id: randomUUID(),
    email: String(email).trim().toLowerCase(),
    passwordHash,
    createdAt: new Date().toISOString()
  };

  users.push(user);
  return user;
}

function listUsers() {
  return users.slice();
}

module.exports = {
  clearUsers,
  createUser,
  findByEmail,
  findById,
  listUsers
};
