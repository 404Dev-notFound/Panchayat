import mongoose, { Document, Model, Schema } from 'mongoose';

export interface IComplaint extends Document {
    title: string;
    description: string;
    status: 'Pending' | 'Resolved' | 'Issue';
    area: string;
    userId: mongoose.Schema.Types.ObjectId;
    assignedTo?: string;
    voiceUrl?: string; // Optional URL if logged from voice
    createdAt: Date;
}

const ComplaintSchema = new Schema<IComplaint>({
    title: { type: String, required: true },
    description: { type: String, required: true },
    status: { type: String, enum: ['Pending', 'Resolved', 'Issue'], default: 'Pending' },
    area: { type: String, required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    assignedTo: { type: String },
    voiceUrl: { type: String },
    createdAt: { type: Date, default: Date.now }
});

export const Complaint: Model<IComplaint> = mongoose.models.Complaint || mongoose.model<IComplaint>('Complaint', ComplaintSchema);
