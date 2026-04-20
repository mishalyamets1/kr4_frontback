const mongoose = require('mongoose');

async function connectMongo() {
  const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017';
  const dbName = process.env.MONGO_DB_NAME || 'practice20';

  await mongoose.connect(mongoUri, {
    dbName,
  });
}

module.exports = {
  mongoose,
  connectMongo,
};
