import { Schema, model, Document } from "mongoose";
import bcrypt from "bcrypt";

export type Role = 'admin' | 'educator';

export interface IUser extends Document {
  email: string;
  password: string;
  name: string;
  role: Role;
  comparePassword(password: string): Promise<boolean>;
}

const UserSchema = new Schema<IUser>({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  name: { type: String, required: true },
  role: { type: String, enum: ['admin', 'educator'], default: 'educator' }
}, { timestamps: true });

UserSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

UserSchema.methods.comparePassword = function(password: string) {
  return bcrypt.compare(password, this.password);
};

export const User = model<IUser>('Userr', UserSchema);
