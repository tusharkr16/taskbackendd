import { Schema, model, Document } from "mongoose";

export interface ISessionNote extends Document {
  student: Schema.Types.ObjectId;
  author: Schema.Types.ObjectId;
  content: string;
  sessionDate: Date;
  tags?: string[];
}

const SessionNoteSchema = new Schema<ISessionNote>({
  student: { type: Schema.Types.ObjectId, ref: 'Student', required: true },
  author: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  content: { type: String, required: true },
  sessionDate: { type: Date, required: true },
  tags: [{ type: String }]
}, { timestamps: true });

export const SessionNote = model<ISessionNote>('SessionNote', SessionNoteSchema);
