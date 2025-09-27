import { Schema, model, Document, Types } from "mongoose";

export interface IStudent extends Document {
  firstName: string;
  lastName?: string;
  dob?: Date;
  aadhaar?: string;
  grade?: string;
  notes?: string;
  createdBy: Types.ObjectId; 
}

const StudentSchema = new Schema<IStudent>(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, trim: true },
    dob: { type: Date },
    aadhaar: { type: String, trim: true },
    grade: { type: String },
    notes: { type: String, default: "" },
    createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

export const Student = model<IStudent>("Studentss", StudentSchema);
