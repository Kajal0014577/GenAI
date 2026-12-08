import React,{useState} from 'react'
import '../style/interview.scss';
import { useParams } from 'react-router';
import { useInterview } from '../HOOK/useInterview';

const REPORT = {
  matchScore: 88,
  technicalQuestions: [
    {
      question: 'Explain the Node.js event loop and how it handles asynchronous operations.',
      intention: "To assess the candidate's deep understanding of Node.js runtime architecture.",
      answer: 'The candidate should explain the different phases of the event loop (timers, pending callbacks, poll, check, close) and how non-blocking I/O is offloaded to libuv.'
    },
    {
      question: 'How do you optimize a MongoDB aggregation pipeline for high-volume datasets?',
      intention: 'To test practical experience with database performance tuning.',
      answer: 'Focus on using $match and $project as early as possible to reduce the document stream, ensure proper compound indexing, and avoid blocking stages like $sort on unindexed fields.'
    },
    {
      question: 'Can you describe the Cache-Aside pattern and how you handle cache invalidation?',
      intention: "To evaluate the candidate's understanding of distributed caching strategies.",
      answer: 'The candidate should explain that the application checks the cache first, falls back to the DB on a miss, updates the cache, and uses TTLs or write-through invalidation to prevent stale data.'
    }
  ],
  behavioralQuestions: [
    {
      question: 'Describe a time when you had to optimize a piece of code or system under a tight deadline.',
      intention: 'To evaluate problem-solving skills and the use of monitoring/profiling tools under pressure.',
      answer: 'The candidate should use the STAR method. They should mention identifying the bottleneck with profiling metrics, implementing a targeted fix, and verifying the performance gain.'
    },
    {
      question: 'How do you approach learning a new technology, such as your transition into backend architecture?',
      intention: 'To assess adaptability and the ability to stay updated with industry trends.',
      answer: 'The candidate should describe their process: reading official documentation, building a small proof-of-concept project, and applying best practices incrementally.'
    }
  ],
  skillGaps: [
    { skill: 'Message Queues (Kafka/RabbitMQ)', severity: 'high' },
    { skill: 'Advanced Docker & CI/CD Pipelines', severity: 'medium' },
    { skill: 'Distributed Systems Design', severity: 'medium' },
    { skill: 'Production-level Redis management', severity: 'low' }
  ],
  preparationPlan: [
    {
      day: 1,
      focus: 'Node.js Internals & Streams',
      tasks: ['Deep dive into the Event Loop & worker threads', 'Build a file processor using Node Streams']
    },
    {
      day: 2,
      focus: 'Advanced MongoDB & Indexing',
      tasks: ['Study Compound & Covered Indexes', 'Analyze query execution plans using explain()']
    },
    {
      day: 3,
      focus: 'Caching & Redis Strategies',
      tasks: ['Read about Redis eviction policies', 'Implement a rate limiter and cache-aside wrapper']
    },
    {
      day: 4,
      focus: 'System Design & Microservices',
      tasks: ['Review API Gateway patterns & load balancing', 'Design a scalable URL shortener or notification service']
    },
    {
      day: 5,
      focus: 'Message Queues & DevOps Basics',
      tasks: ['Set up a local RabbitMQ/Kafka producer-consumer', 'Write a multi-stage Dockerfile']
    },
    {
      day: 6,
      focus: 'Data Structures & Algorithms',
      tasks: ['Solve 4 medium problems on Trees & Graphs', 'Review time/space complexity trade-offs']
    },
    {
      day: 7,
      focus: 'Mock Interview & Project Review',
      tasks: ['Practice STAR stories for past projects', 'Conduct a timed 45-minute mock technical interview']
    }
  ]
};

const NAV_ITEMS = [
  {
    id: 'technical',
    label: 'Technical Questions',
    icon: (
      <svg xmlns="http://w3.org" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    )
  },
  {
    id: 'behavioral',
    label: 'Behavioral Questions',
    icon: (
      <svg xmlns="http://w3.org" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    )
  },
  {
    id: 'roadmap',
    label: 'Road Map',
    icon: (
      <svg xmlns="http://w3.org" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
        <line x1="9" y1="3" x2="9" y2="18" />
        <line x1="15" y1="6" x2="15" y2="21" />
      </svg>
    )
  }
];
const QuestionCard = ({ item, index }) => {
  const [isOpen, setIsOpen] = useState(index === 0);
  return (
    <div className={`question-card ${isOpen ? 'open' : ''}`}>
      <div className="question-header" onClick={() => setIsOpen(!isOpen)}>
        <div className="question-title-group">
          <span className="q-badge">Q{index + 1}</span>
          <h3>{item.question}</h3>
        </div>
        <span className="toggle-icon">{isOpen ? '−' : '+'}</span>
      </div>
      {isOpen && (
        <div className="question-body">
          <div className="info-block intention">
            <span className="block-label">🎯 Interviewer Intention</span>
            <p>{item.intention}</p>
          </div>
          <div className="info-block answer">
            <span className="block-label">💡 Ideal Answer Strategy</span>
            <p>{item.answer}</p>
          </div>
        </div>
      )}
    </div>
  );
};
const Interview = () => {
  const {InterviewId} = useParams();
  const {downloadResume} = useInterview();
  const [activeTab, setActiveTab] = useState('technical');
  return (
    <div className="interview-page">
      <header className="interview-header">
        <div>
          <h1>Your Custom <span className="highlight">Interview Strategy</span></h1>
          <p className="subtitle">AI-tailored preparation report based on your profile & target role</p>
        </div>

        <div className="score-card">
          <div className="score-circle">
            <span>{REPORT.matchScore}%</span>
          </div>
          <div className="score-info">
            <span className="score-label">Profile Match</span>
            <span className="score-status">Strong Fit</span>
          </div>
        </div>
      </header>
      <div className="interview-layout">
        <aside className="interview-sidebar">
          <nav className="nav-menu">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                className={`nav-btn ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => setActiveTab(item.id)}>
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
          <button
                className="download-resume-btn"
                onClick={() => downloadResume(InterviewId)}>Download Resume
              </button>
        </aside>
        <main className="interview-main">
          {activeTab === 'technical' && (
            <section className="content-section">
              <div className="section-header">
                <h2>Technical Questions</h2>
                <span className="count-badge">{REPORT.technicalQuestions.length} Questions</span>
              </div>
              <div className="cards-list">
                {REPORT.technicalQuestions.map((item, idx) => (
                  <QuestionCard key={idx} item={item} index={idx} />
                ))}
              </div>
            </section>
          )}
          {activeTab === 'behavioral' && (
            <section className="content-section">
              <div className="section-header">
                <h2>Behavioral Questions</h2>
                <span className="count-badge">{REPORT.behavioralQuestions.length} Questions</span>
              </div>
              <div className="cards-list">
                {REPORT.behavioralQuestions.map((item, idx) => (
                  <QuestionCard key={idx} item={item} index={idx} />
                ))}
              </div>
            </section>
          )}

          {activeTab === 'roadmap' && (
            <section className="content-section">
              <div className="section-header">
                <h2>7-Day Preparation Roadmap</h2>
                <span className="count-badge">Action Plan</span>
              </div>
              <div className="roadmap-timeline">
                {REPORT.preparationPlan.map((plan) => (
                  <div key={plan.day} className="roadmap-card">
                    <div className="day-badge">Day {plan.day}</div>
                    <div className="roadmap-content">
                      <h3>{plan.focus}</h3>
                      <ul>
                        {plan.tasks.map((task, i) => (
                          <li key={i}>{task}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>
        <aside className="skill-gaps-panel">
          <div className="panel-card">
            <h3>Identified Skill Gaps</h3>
            <p className="panel-desc">Focus areas to bridge before your interview</p>
            <div className="gaps-list">
              {REPORT.skillGaps.map((gap, idx) => (
                <div key={idx} className="gap-item">
                  <span className="gap-name">{gap.skill}</span>
                  <span className={`severity-badge ${gap.severity}`}>
                    {gap.severity}
                    </span>
                    </div>
              ))}
              </div>
              </div>
              </aside>
              </div>
              </div>
  )
}
export default Interview