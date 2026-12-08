const { GoogleGenAI } = require("@google/genai");
const { z } = require("zod");
const { zodToJsonSchema } = require("zod-to-json-schema");
const puppeteer = require("puppeteer");
const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY
});
async function generateWithFallback({ contents, schema }) {
    const models = ["gemini-3.8-flash", "gemini-3.5-flash-lite", "gemini-3.5-flash",
        ,"gemini-4-hydrogen","gemini-3.5-turbo-lite"];
    let lastError;
    for (const model of models) {
        for (let attempt = 0; attempt < 2; attempt++) {
            try {
                return await ai.models.generateContent({
                    model,
                    contents,
                    config: {
                        responseMimeType: "application/json",
                        responseSchema: zodToJsonSchema(schema)
                    }
                });
            } catch (err) {
                lastError = err;
                console.warn(`Model ${model} busy (status ${err.status}), retrying...`);
                if (err.status === 503 || err.status === 429) {
                    await new Promise((res) => setTimeout(res, 1500));
                    continue;
                }
                break; // Agar model deprecated/invalid ho toh agle model par jump karega
            }
        }
    }
    throw lastError;
}
const interviewReportSchema = z.object({
    matchScore: z.number().describe("A score between 0 and 100 indicating how well the candidate's profile matches the job description"),
    technicalQuestions: z.array(z.object({
        question: z.string().describe("The technical question can be asked in the interview"),
        intention: z.string().describe("The intention of interviewer behind asking this question"),
        answer: z.string().describe("How to answer this question, what points to cover, what approach to take etc.")
    })).describe("Technical questions that can be asked in the interview along with their intention and how to answer them"),
    behavioralQuestions: z.array(z.object({
        question: z.string().describe("The behavioral question can be asked in the interview"),
        intention: z.string().describe("The intention of interviewer behind asking this question"),
        answer: z.string().describe("How to answer this question, what points to cover, what approach to take etc.")
    })).describe("Behavioral questions that can be asked in the interview along with their intention and how to answer them"),
    skillGaps: z.array(z.object({
        skill: z.string().describe("The skill which the candidate is lacking"),
        severity: z.enum(["low", "medium", "high"]).describe("The severity of this skill gap")
    })).describe("List of skill gaps in the candidate's profile along with their severity"),
    preparationPlan: z.array(z.object({
        day: z.number().describe("The day number in the preparation plan, starting from 1"),
        focus: z.string().describe("The main focus of this day in the preparation plan"),
        tasks: z.array(z.string()).describe("List of tasks to be done on this day")
    })).describe("A day-wise preparation plan for the candidate")
});

const resumePdfSchema = z.object({
    html: z.string().describe("Complete, clean, ATS-friendly HTML document with internal CSS for the tailored resume")
});
async function generateInterviewReport({ resume, selfDescription, jobDescription }) {
    const prompt = `Generate an interview report for a candidate with the following details:
    Resume: ${resume}
    Self Description: ${selfDescription}
    Job Description: ${jobDescription}`;

    const response = await generateWithFallback({
        contents: prompt,
        schema: interviewReportSchema
    });

    return JSON.parse(response.text);
}
async function generateResumePdf({ resume, selfDescription, jobDescription }) {
    const prompt = `Create a professional, ATS-friendly tailored resume in clean HTML + CSS format based on the candidate's details and target job description.
    Make sure it fits cleanly on 1-2 pages with good typography, margins, and clear section headings (Summary, Skills, Experience, Projects, Education).
    
    Candidate Resume: ${resume}
    Self Description: ${selfDescription}
    Target Job Description: ${jobDescription}`;

    const response = await generateWithFallback({
        contents: prompt,
        schema: resumePdfSchema
    });

    const { html } = JSON.parse(response.text);

    const browser = await puppeteer.launch({ headless: "new" });
    try {
        const page = await browser.newPage();
        await page.setContent(html, { waitUntil: "networkidle0" });
        const pdfBuffer = await page.pdf({
            format: "A4",
            printBackground: true,
            margin: {
                top: "15mm",
                right: "15mm",
                bottom: "15mm",
                left: "15mm"
            }
        });
        return Buffer.from(pdfBuffer);
    } finally {
        await browser.close();
    }
}
module.exports = { generateInterviewReport, generateResumePdf };