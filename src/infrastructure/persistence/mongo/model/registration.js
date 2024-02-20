import mongoose from 'mongoose';

const registrationSchema = new mongoose.Schema({
  event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  finalizedAt: { type: Date },
  status: {
    type: String,
    enum: ['Attending', 'Not Attending', 'Not Yet Responded'],
    default: 'Not Yet Responded',
  },
});

export default mongoose.model('Registration', registrationSchema);
