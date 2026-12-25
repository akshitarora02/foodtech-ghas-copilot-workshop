const express = require('express');
const restaurants = require('./routes/restaurants');
const orders = require('./routes/orders');
const users = require('./routes/users');
const media = require('./routes/media');
const coupons = require('./routes/coupons');

const app = express();
app.use(express.json());

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.use('/api/restaurants', restaurants);
app.use('/api/orders', orders);
app.use('/api/users', users);
app.use('/api/media', media);
app.use('/api/coupons', coupons);

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`QuickBite API listening on :${port}`));
}

module.exports = app;
