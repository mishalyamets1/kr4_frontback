require('dotenv').config();

const app = require('./app');
const { connectMongo } = require('./db');

const port = Number(process.env.PORT_20 || 3001);

async function start() {
  try {
    await connectMongo();
    app.listen(port, () => {
      console.log(`Mongo API is running on http://localhost:${port}`);
    });
  } catch (error) {
    console.error('Failed to start Mongo API:', error.message);
    process.exit(1);
  }
}

start();
