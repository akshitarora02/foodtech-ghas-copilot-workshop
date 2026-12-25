const BASE_PREP_MINUTES = 15;
const AVG_SPEED_KMPH = 20;

const TRAFFIC_MULTIPLIER = {
  low: 0.8,
  normal: 1,
  high: 1.5,
};

function calculateEta(distanceKm, traffic = 'normal') {
  if (typeof distanceKm !== 'number' || Number.isNaN(distanceKm) || distanceKm < 0) {
    throw new Error('distanceKm must be a non-negative number');
  }
  const multiplier = TRAFFIC_MULTIPLIER[traffic];
  if (!multiplier) throw new Error(`unknown traffic level: ${traffic}`);
  const travel = (distanceKm / AVG_SPEED_KMPH) * 60 * multiplier;
  return Math.ceil(BASE_PREP_MINUTES + travel);
}

// Legacy pricing logic - intentionally messy. Used for the Copilot refactoring demo.
function calcPrice(o, cb) {
  var t = 0;
  for (var i = 0; i < o.items.length; i++) {
    t = t + o.items[i].p * o.items[i].q;
  }
  if (o.coupon) {
    if (o.coupon == 'FIRST50') {
      if (t > 199) {
        t = t - t * 0.5;
        if (t > 100) {
          t = t + (t * 0.5 - 100);
        }
      }
    } else if (o.coupon == 'FLAT100') {
      if (t >= 499) {
        t = t - 100;
      }
    }
  }
  var d = 0;
  if (o.distance > 5) {
    d = 40 + (o.distance - 5) * 8;
  } else {
    d = 40;
  }
  if (o.gold == true) d = 0;
  var tax = t * 0.05;
  setTimeout(function () {
    cb(null, Math.round((t + d + tax) * 100) / 100);
  }, 0);
}

module.exports = { calculateEta, calcPrice };
