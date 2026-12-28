
import mongoose from "mongoose";
import { PDFParse } from "pdf-parse";
import GenInterview from "../services/ai.js";
import interviewReportModel from "../schema/interview.model.js";

async function GenerateInterview(req, res) {
  let parser;

  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Resume file is required",
      });
    }

    // Extract text from PDF
    parser = new PDFParse({
      data: new Uint8Array(req.file.buffer),
    });

    const pdfData = await parser.getText();
    const resumeText = pdfData?.text?.trim() || "";

    if (!resumeText) {
      return res.status(400).json({
        success: false,
        message: "Could not extract text from PDF",
      });
    }

    const {
      selfDescription = "",
      jobDescription = "",
    } = req.body;

    const aiReport = await GenInterview({
      resume: resumeText,
      selfDescription,
      jobDescription,
    });

    const interviewReport = await interviewReportModel.create({
      userId: req.user.id,
      resume: resumeText,
      selfDescription,
      jobDescription,
      ...aiReport,
    });

    return res.status(201).json({
      success: true,
      message: "Interview report generated successfully",
      data: interviewReport,
    });

  } catch (error) {
    console.error("GenerateInterview Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to generate interview report",
    });

  } finally {
    if (parser) {
      await parser.destroy();
    }
  }
}


// Get report by report ID
async function getInterviewReportById(req, res) {
  try {
    const { interviewId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(interviewId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Interview ID",
      });
    }

    const interviewReport = await interviewReportModel.findOne({
      _id: interviewId,
      userId: req.user.id,
    });

    if (!interviewReport) {
      return res.status(404).json({
        success: false,
        message: "Interview Report not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Interview Report fetched successfully",
      data: interviewReport,
    });

  } catch (error) {
    console.error("getInterviewReportById Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
}

// Get the latest report for the authenticated user without exposing a report ID in the URL.
async function getLatestInterview(req, res) {
  try {
    const interviewReport = await interviewReportModel
      .findOne({ userId: req.user.id })
      .sort({ createdAt: -1 });

    if (!interviewReport) {
      return res.status(404).json({
        success: false,
        message: "No interview report found for this user",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Latest interview report fetched successfully",
      data: interviewReport,
    });
  } catch (error) {
    console.error("getLatestInterview Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
}


// Get all reports of logged-in user
async function getAllInterview(req, res) {
  try {
    const interviewReports = await interviewReportModel
      .find({ userId: req.user.id })
      .sort({ createdAt: -1 }).select("-resume -matchScore -technicalQuestions -behavioralQuestions -preparationPlan")

    return res.status(200).json({
      success: true,
      message: "Interview Reports fetched successfully",
      data: interviewReports,
    });

  } catch (error) {
    console.error("getAllInterview Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
}

export {
  GenerateInterview,
  getInterviewReportById,
  getLatestInterview,
  getAllInterview,
};
