import mongoose from 'mongoose';

// Define the Notification schema
const notificationSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User', // Reference to the User model
  },
  type: {
    type: String,
    enum: ['welcome', 'role_update', 'course_purchase', 'course_complete', 'payment', 'new_course', 'request'],
    required: true,
  },
  message: {
    type: String,
    required: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
  read: {
    type: Boolean,
    default: false,
  },
});

// Create indexes for Notification model to optimize queries
notificationSchema.index({ userId: 1, timestamp: -1 });
notificationSchema.index({ type: 1 });
notificationSchema.index({ read: 1 });

// Create and export the Notification model
const Notification = mongoose.models.Notification || mongoose.model('Notification', notificationSchema);
export default Notification;
