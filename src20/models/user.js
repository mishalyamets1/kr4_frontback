const { mongoose } = require('../db');
const Counter = require('./counter');

const unixNow = () => Math.floor(Date.now() / 1000);

const userSchema = new mongoose.Schema(
  {
    id: {
      type: Number,
      unique: true,
      index: true,
    },
    first_name: {
      type: String,
      required: true,
      trim: true,
    },
    last_name: {
      type: String,
      required: true,
      trim: true,
    },
    age: {
      type: Number,
      required: true,
      min: 0,
    },
    created_at: {
      type: Number,
      default: unixNow,
    },
    updated_at: {
      type: Number,
      default: unixNow,
    },
  },
  {
    versionKey: false,
  }
);

async function getNextId() {
  const counter = await Counter.findByIdAndUpdate(
    'users',
    { $inc: { seq: 1 } },
    { returnDocument: 'after', upsert: true }
  );

  return counter.seq;
}

userSchema.pre('save', async function assignIdAndTimestamps() {
  const now = unixNow();

  if (!this.id) {
    this.id = await getNextId();
    this.created_at = now;
  }

  this.updated_at = now;
});

const User = mongoose.model('User20', userSchema, 'users');

module.exports = User;
