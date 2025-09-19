import mongoose from 'mongoose';

const SkillSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    tag: { // was tags: [String]
      type: String,
      required: true,
    },
    tokenValue: {
      type: Number,
      required: true,
    },
     level: { // was tags: [String]
      type: String,
      required: true,
    },
    meetLink: {
      type: String,
    },
     duration: { type: String },         // ✅ Must be present!
  prerequisites: { type: String },    // ✅ Must be present!

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.models.Skill || mongoose.model('Skill', SkillSchema);
