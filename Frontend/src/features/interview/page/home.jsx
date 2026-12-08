import React, { useState, useRef } from 'react';
import { useNavigate } from "react-router";
import "../style/home.scss";
import { useInterview } from '../HOOK/useInterview';
const Home = () => {
    const { loading, generateReport, reports } = useInterview();
    const [jobDescription, setJobDescription] = useState("");
    const [selfDescription, setSelfDescription] = useState("");
    const resumeInputRef = useRef();
    const navigate = useNavigate();
    const handleGenerate = async () => {
        const resumeFile = resumeInputRef.current?.files[0];
        const reportData = await generateReport({
            jobDescription,
            selfDescription,
            resumeFile
        });
        if (reportData) {
            navigate(`/interview/${reportData._id}`);
        }
    };
    return (
        <main className='home'>
            <div className='interview-input-group'>
                <div className='left'>
                    <label htmlFor="jobDescription">Job Description</label>
                    <textarea
                        name='jobDescription'
                        id='jobDescription'
                        placeholder='Enter job Description here...'
                        value={jobDescription}
                        onChange={(e) => setJobDescription(e.target.value)}
                    ></textarea>
                </div>
                <div className='right'>
                    <div className='input-group'>
                        <label htmlFor="resume">Upload resume</label>
                        <input
                            ref={resumeInputRef}
                            type='file'
                            name='resume'
                            id='resume'
                            accept='.pdf'
                        />
                    </div>
                    <div className='input-group'>
                        <label htmlFor="selfDescription">Self Description</label>
                        <textarea
                            name='selfDescription'
                            id='selfDescription'
                            placeholder='Enter yourself in few words'
                            value={selfDescription}
                            onChange={(e) => setSelfDescription(e.target.value)}
                        ></textarea>
                    </div>
                    <button
                        className='generate-btn'
                        onClick={handleGenerate}
                        disabled={loading}
                    >
                        {loading ? 'Generating...' : 'Generate Interview Report'}
                    </button>
                </div>
            </div>
        </main>
    );
};
export default Home;