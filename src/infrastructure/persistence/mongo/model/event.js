import mongoose from 'mongoose';

const eventSchema = new mongoose.Schema({
  eventName: { type: String, required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  location: { type: String, required: true },
  registrationEndDate: {
    type: Date,
    default: () => {
      return this.startDate - 1 * 60 * 60 * 1000;
    },
  },
  description: { type: String },
  status: { type: String, enum: ['Draft', 'Published', 'Archived'], default: 'Draft' },
  organizer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
});

export default mongoose.model('Event', eventSchema);
