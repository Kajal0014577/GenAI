import axios from "axios";
const api = axios.create({
  baseURL: "http://localhost:3000",
  withCredentials: true,
});
export const generateInterviewReport = async ({ jobDescription, selfDescription, resumeFile }) => {
  try {
    const formData = new FormData();
    formData.append("jobDescription", jobDescription);
    formData.append("selfDescription", selfDescription);
    if (resumeFile) {
      formData.append("resume", resumeFile); 
    }
    const response = await api.post("/api/interview", formData)
    return response.data;
  } catch (error) {
    console.error("Error in generateInterviewReport:", error);
    throw error;
  }
};
export const getInterviewReportById = async (param) => {
  try {
    const id = typeof param === "object" ? (param.interviewId || param.InterviewId) : param;
    const response = await api.get(`/api/interview/${id}`);
    return response.data;
  } catch (error) {
    console.error("Error in getInterviewReportById:", error);
    throw error;
  }
};
export const downloadResumePdf = async (param) => {
  try {
    const id = typeof param === "object" ? (param.interviewId || param.InterviewId) : param;
    const response = await api.get(`/api/interview/resume/${id}`, {
      responseType: "blob",
    });
    return response.data;
  } catch (error) {
    console.error("Error in downloadResumePdf:", error);
    throw error;
  }
};
export const getAllInterviewReports = async () => {
  try {
    const response = await api.get("/api/interview");
    return response.data;
  } catch (error) {
    console.error("Error in getAllInterviewReports:", error);
    throw error;
  }
};
