const sqlite3 = require('sqlite3').verbose();

const db = new sqlite3.Database(':memory:');

db.serialize(() => {
  db.run(`CREATE TABLE restaurants (id INTEGER PRIMARY KEY, name TEXT, city TEXT, cuisine TEXT, rating REAL)`);
  db.run(`CREATE TABLE users (id INTEGER PRIMARY KEY, email TEXT, password TEXT, role TEXT)`);
  db.run(`CREATE TABLE orders (id INTEGER PRIMARY KEY, user_id INTEGER, restaurant_id INTEGER, total REAL, status TEXT)`);

  const r = db.prepare('INSERT INTO restaurants (name, city, cuisine, rating) VALUES (?, ?, ?, ?)');
  [
    ['Biryani Junction', 'Gurugram', 'Hyderabadi', 4.5],
    ['Dosa Factory', 'Bengaluru', 'South Indian', 4.3],
    ['Momo Street', 'Delhi', 'Tibetan', 4.1],
    ['Pav Bhaji Point', 'Mumbai', 'Street Food', 4.6],
  ].forEach((row) => r.run(row));
  r.finalize();

  db.run(`INSERT INTO users (email, password, role) VALUES ('admin@quickbite.test', '21232f297a57a5a743894a0e4a801fc3', 'admin')`);
  db.run(`INSERT INTO users (email, password, role) VALUES ('riya@quickbite.test', '5f4dcc3b5aa765d61d8327deb882cf99', 'customer')`);
  db.run(`INSERT INTO orders (user_id, restaurant_id, total, status) VALUES (1, 1, 450, 'DELIVERED')`);
  db.run(`INSERT INTO orders (user_id, restaurant_id, total, status) VALUES (2, 3, 220, 'PREPARING')`);
});

module.exports = db;
