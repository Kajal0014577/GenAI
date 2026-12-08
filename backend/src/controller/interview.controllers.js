const pdfParse = require ("pdf-parse")
const {generateInterviewReport,generateResumePdf} = require("../services/ai.service")
const interviewReportModel = require("../models/interviewReport.model")
const mongoose = require("mongoose");
/**
 * @description Controller to generate interview report based on user 
 * self description,resume and job description 
 */
async function generateInterviewReportController(req,res) {
   try {
        let resumeText = "";
        if (req.file) {
            const resumeContent = await (new pdfParse.PDFParse(Uint8Array.from(req.file.buffer))).getText();
            resumeText = resumeContent.text;
        }
        const { selfDescription, jobDescription } = req.body;
        if (!resumeText && !selfDescription) {
            return res.status(400).json({
                message: "Please provide either a resume PDF or a self description."
            });
        }
        const interviewReportByAi = await generateInterviewReport({
            resume: resumeText,
            selfDescription,
            jobDescription
        });
        const interviewReport = await interviewReportModel.create({
            user: req.user.id,
            resume: resumeText,
            selfDescription,
            jobDescription,
            ...interviewReportByAi
        });
        res.status(201).json({
            message: "Interview report generated successfully",
            interviewReport
        });
    } catch (error) {
        console.error("Error in generateInterviewReportController:", error);
        res.status(500).json({
            message: "Failed to generate interview report",
            error: error.message
        });
    }
}
async function getInterviewReportByIdController(req,res) {
    const {interviewId} = req.params
    const interviewReport = await interviewReportModel.findOne({_id: interviewId,user:req.user.id})
    if(!interviewReport){
        return res.status(404).json({
            message:"Interview report not found."
        })
    }
    res.status(200).json({
        message:"Interview report fetched successfully.",
        interviewReport
    })
}
async function getAllInterview(req, res) {
    try {
        const interviewReports = await interviewReportModel.find({ user: req.user.id }); // adjust field name if needed
        return res.status(200).json({ interviewReports });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}
async function generateResumePdfController(req, res) {
  try {
    const { interviewId } = req.params;
    const interviewReport = await interviewReportModel.findOne({
      _id: interviewId,
      user: req.user.id,
    });
    if (!interviewReport) {
      return res.status(404).json({ message: "Interview report not found." });
    }
    const pdfBuffer = await generateResumePdf({
      resume: interviewReport.resume,
      selfDescription: interviewReport.selfDescription,
      jobDescription: interviewReport.jobDescription,
    });
    res.set({
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="resume_${interviewId}.pdf"`,
      "Content-Length": pdfBuffer.length,
    });
    return res.send(pdfBuffer);
  } catch (error) {
    console.error("Error in generateResumePdfController:", error);
    return res.status(500).json({ message: error.message });
  }
}
  /*const pdfBuffer = await generateResumePdf({
    resume: interviewReport.resume,
    selfDescription: interviewReport.selfDescription,
    jobDescription: interviewReport.jobDescription
});
res.set({
    "Content-Type": "application/pdf",
    "Content-Disposition": `attachment; filename="resume_${interviewId}.pdf"`,
    "Content-Length": pdfBuffer.length,
});
return res.send(pdfBuffer);*/
module.exports = { generateInterviewReportController,getInterviewReportByIdController,getAllInterview,
    generateResumePdfController}