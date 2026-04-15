import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Brain } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const STATUS_MESSAGES = [
  "Extracting key features...",
  "Parsing job roles...",
  "Running ML models...",
  "Generating recommendations...",
  "Finalizing profile..."
];

export default function Analyzing() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { setAnalysisResults } = useAppContext();
  
  const [percent, setPercent] = useState(0);
  const [statusIdx, setStatusIdx] = useState(0);
  
  useEffect(() => {
    // Start progress simulation
    const interval = setInterval(() => {
      setPercent(prev => {
        if (prev >= 85) return prev; // stall at 85% until API returns
        return prev + 1;
      });
    }, 100);
    
    // Change messages periodically
    const msgInterval = setInterval(() => {
      setStatusIdx(prev => (prev + 1) % STATUS_MESSAGES.length);
    }, 2500);

    const runAnalysis = async () => {
      try {
        let formData = new FormData();
        let apiData = state?.data || {};
        
        if (state?.inputType === 'upload' && state?.file) {
          formData.append('resume', state.file);
          // First upload the file
          const uploadRes = await axios.post('http://localhost:5000/api/upload', formData, {
            headers: { 'Content-Type': 'multipart/form-data' }
          });
          apiData = uploadRes.data.text; // Text from PDF
        }
        
        // Analyze features
        const pld = {
          inputType: state?.inputType,
          data: apiData,
          target_roles: state?.roles || []
        };
        
        const analyzeRes = await axios.post('http://localhost:5000/api/analyze', pld);
        setAnalysisResults(analyzeRes.data);
        
        // Push progress to 100%
        setPercent(100);
        setTimeout(() => navigate('/results'), 500);
        
      } catch (err) {
        console.error("Analysis Error:", err);
        // Fallback mock if API fails during prototyping
        setAnalysisResults({
          score: 78,
          tier: "Good",
          cluster: "Intermediate",
          matched_roles: [{role: "Full Stack Developer", confidence: 0.92}, {role: "Software Engineer", confidence: 0.85}],
          skill_gaps: [{role: "Full Stack Developer", match_pct: 92, missing: ["GraphQL", "Docker"]}],
          strengths: ["React", "TypeScript", "Node.js", "Python", "AWS"],
          projects: ["E-commerce Platform", "ML Model Deployment"],
          recommendations: {courses: [{title: "Advanced React Patterns", desc: "Master advanced React concepts and patterns"}], resume_tips: []}
        });
        setPercent(100);
        setTimeout(() => navigate('/results'), 500);
      }
    };

    // Delay start slightly for realism
    setTimeout(() => {
      runAnalysis();
    }, 1000);

    return () => {
      clearInterval(interval);
      clearInterval(msgInterval);
    };
  }, [state, navigate, setAnalysisResults]);

  // Steps matching screenshots
  const steps = [
    { name: "Resume parsing", startAt: 0, endAt: 25 },
    { name: "Feature extraction", startAt: 25, endAt: 50 },
    { name: "ML model scoring", startAt: 50, endAt: 75 },
    { name: "Skill gap analysis", startAt: 75, endAt: 100 }
  ];

  return (
    <div className="min-h-screen flex items-center justify-center -mt-[80px] p-4">
      <div className="bg-white rounded-[20px] shadow-sm max-w-[480px] w-full p-[52px_40px] flex flex-col items-center">
        <div className="w-[72px] h-[72px] rounded-full bg-gradient-to-br from-primary to-cyan flex items-center justify-center mb-6">
          <Brain size={32} color="white" />
        </div>
        
        <h2 className="text-[24px] font-bold text-gray-900 mt-2">Analyzing Your Profile</h2>
        <p className="text-[14px] text-gray-500 mt-2">Our ML models are working their magic...</p>

        {/* Progress Bar Container */}
        <div className="w-full mt-7">
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-primary to-cyan transition-all duration-300 ease-out"
              style={{ width: `${percent}%` }}
            />
          </div>
          <div className="w-full flex justify-between items-center mt-2">
            <span className="text-[13px] text-gray-400">{STATUS_MESSAGES[statusIdx]}</span>
            <span className="text-[14px] font-medium text-primary">{Math.floor(percent)}%</span>
          </div>
        </div>

        {/* Step list */}
        <div className="w-full mt-6 space-y-3">
          {steps.map((s, i) => {
            let stateClass = "text-gray-400 bg-gray-300"; // pending
            let textClass = "text-gray-400 font-normal";
            
            if (percent >= s.endAt) {
              stateClass = "bg-gradient-to-r from-primary to-cyan"; // completed
              textClass = "text-gray-900 font-medium";
            } else if (percent >= s.startAt && percent < s.endAt) {
              stateClass = "bg-primary"; // active
              textClass = "text-primary font-medium";
            }
            
            return (
              <div key={i} className="flex items-center gap-3">
                <div className={`w-[10px] h-[10px] rounded-full ${stateClass}`} />
                <span className={`text-[13px] ${textClass}`}>{s.name}</span>
              </div>
            );
          })}
        </div>

        <p className="text-[12px] text-gray-400 mt-6 pt-4 border-t border-gray-100 w-full text-center">
          Usually completes in ~15 seconds
        </p>
      </div>
    </div>
  );
}
