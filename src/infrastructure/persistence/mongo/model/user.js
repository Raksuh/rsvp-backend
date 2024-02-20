import crypto from 'crypto-js';
import mongoose from 'mongoose';
const { SHA512 } = crypto;

const userSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  // managedEvents: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Event' }],
  // pastEvents: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Event' }],
  // invitedEvents: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Event' }]
});

userSchema.pre('save', async (next) => {
  this.password = SHA512(this.password).toString();
  next();
});

export default mongoose.model('User', userSchema);
