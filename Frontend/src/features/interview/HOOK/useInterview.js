import {
  getAllInterviewReports,
  generateInterviewReport,
  getInterviewReportById,
  downloadResumePdf,
} from "../services/interview.api";
import { useContext, useEffect } from "react";
import { InterviewContext } from "../interview.context";
import { useParams } from "react-router";
export const useInterview = () => {
  const context = useContext(InterviewContext);
  const params = useParams();
  const InterviewId = params.InterviewId || params.interviewId; 
  if (!context) {
    throw new Error("useInterview must be used within an InterviewProvider");
  }
  const { loading, setLoading, report, setReport, reports, setReports } = context;
  const generateReport = async ({ jobDescription, selfDescription, resumeFile }) => {
    setLoading(true);
    try {
      const response = await generateInterviewReport({
        jobDescription,
        selfDescription,
        resumeFile,
      });
      console.log("Generate API Response:", response);
      if (response?.interviewReport) {
        setReport(response.interviewReport);
      }
      return response.interviewReport;
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  const getReportById = async ({ InterviewId }) => {
    if (!InterviewId || InterviewId === "undefined") return;
    setLoading(true);
    try {
      const response = await getInterviewReportById({ InterviewId });
      // ✅ Fixed: small 'i' in interviewReport
      if (response?.interviewReport) {
        setReport(response.interviewReport);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  const getReports = async () => {
    try {
      setLoading(true);
      const data = await getAllInterviewReports();
      console.log("API Response:", data);
      // ✅ Fixed: backend sends 'interviewReports'
      if (data?.interviewReports) {
        setReports(data.interviewReports);
      } else if (data?.reports) {
        setReports(data.reports);
      } else if (Array.isArray(data)) {
        setReports(data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };
  const downloadResume = async () => {
    if (!InterviewId || InterviewId === "undefined") {
      console.error("Invalid InterviewId:", InterviewId);
      return;
    }
    try {
      setLoading(true);
      const blob = await downloadResumePdf({ InterviewId });
      const url = window.URL.createObjectURL(new Blob([blob]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `resume_${InterviewId}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download failed:", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (!InterviewId || InterviewId === "undefined") return;
    getReportById({ InterviewId });
  }, [InterviewId]);
  return {
    loading,
    report,
    reports,
    generateReport,
    getReportById,
    getReports,
    downloadResume,
  };
};