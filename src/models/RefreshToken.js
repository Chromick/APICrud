import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  jti: { type: String, required: true, unique: true },
  isRevoked: { type: Boolean, default: false },
  expiresAt: { type: Date, required: true },
  replacedBy: { type: String, default: null }
}, { timestamps: true });
export const RefreshToken = mongoose.model('RefreshToken', schema);
