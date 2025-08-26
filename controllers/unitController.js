const Unit = require('../models/Unit');

async function registerUnit({ userId, plateNumber, model }) {
  const unit = new Unit({ userId, plateNumber, model });
  await unit.save();
  return unit;
}

module.exports = { registerUnit };
