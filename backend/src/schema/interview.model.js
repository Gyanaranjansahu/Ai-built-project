
import mongoose from "mongoose";

const interviewReportSchema = new mongoose.Schema(
  {
    jobDescription: {
      type: String,
      required: true,
    },

    resume: String,
    selfDescription: String,

    matchScore: {
      type: Number,
      min: 0,
      max: 100,
    },

    technicalQuestions: [
      {
        question: String,
        intention: String,
        answer: String,
      },
    ],

    behavioralQuestions: [
      {
        question: String,
        intention: String,
        answer: String,
      },
    ],

    skillGaps: [
      {
        skill: String,
        severity: {
          type: String,
          enum: ["low", "medium", "high"],
        },
      },
    ],

    preparationPlan: [
      {
        day: Number,
        focus: String,
        tasks: [String],
      },
    ],

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
    },

    title: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const interviewReportModel = mongoose.model(
  "InterviewReport",
  interviewReportSchema
);

export default interviewReportModel;
