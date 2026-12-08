const express = require("express")
const authMiddleWare = require("../middlewares/auth.middleware")
const interviewController = require("../controller/interview.controllers")
const upload = require("../middlewares/file.middleware")
const interviewRouter = express.Router()
/**
 * @route POST/api/interview/
 * @description generate new interview report on the basic of user self
 * description,resume pdf and job description
 * @access private 
 */
interviewRouter.post("/",authMiddleWare.authUser,upload.single("resume"),
    interviewController.generateInterviewReportController)
    /**
     * @route GET/interview/:interviewId
     * @description get interview report by interviewId.
     * @access private
     */
    interviewRouter.get("/resume/:interviewId",
    authMiddleWare.authUser,
    interviewController.generateResumePdfController 
    );
    interviewRouter.get("/:interviewId",authMiddleWare.authUser,interviewController.getInterviewReportByIdController)
    /**
     * @routes GET/api/interview/
     * @description get all interview report of logged in user.
     * @acess private
     */
    interviewRouter.get("/",authMiddleWare.authUser,interviewController.getAllInterview)
module.exports = interviewRouter