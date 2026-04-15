import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAppContext } from '../context/AppContext';
import { Pencil, ChevronRight } from 'lucide-react';

export default function Profile() {
  const { userProfile, setAnalysisResults } = useAppContext();
  const navigate = useNavigate();
  const [history, setHistory] = useState([]);

  useEffect(() => {
    // Fetch profile history
    axios.get(`http://localhost:5000/api/profile/${userProfile.id}`)
      .then(res => setHistory(res.data.history || []))
      .catch(err => {
         console.error(err);
         // Mock data if backend fails
         setHistory([
           { id: 1, score: 78, top_roles: [{role: "Full Stack Developer"}], created_at: "2026-04-10T10:00" },
           { id: 2, score: 72, top_roles: [{role: "Frontend Developer"}], created_at: "2026-03-25T10:00" },
           { id: 3, score: 85, top_roles: [{role: "Backend Developer"}], created_at: "2026-02-28T10:00" }
         ]);
      });
  }, [userProfile.id]);

  const loadOldAnalysis = (a) => {
    // Just mock loading it locally from the summary
    setAnalysisResults({
      score: a.score,
      tier: "Good",
      cluster: "Intermediate",
      matched_roles: a.top_roles || [],
      skill_gaps: [],
      strengths: [],
      projects: [],
      recommendations: {}
    });
    navigate('/results');
  };

  const avgScore = history.length ? Math.round(history.reduce((acc, a) => acc + a.score, 0) / history.length) : 0;

  return (
    <div className="absolute top-0 right-0 w-[280px] h-full bg-white/95 backdrop-blur-md shadow-2xl z-[100] p-6 border-l border-gray-100 flex flex-col transform translate-x-0 transition-transform">
      {/* Close button omitted for brevity, assuming just navigating away works but usually right panels need closing. We'll add a 'x' */}
      <button onClick={() => navigate(-1)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-900">×</button>
      
      <div className="flex flex-col items-center mt-8">
        <div className="w-[64px] h-[64px] rounded-full bg-gradient-to-r from-primary to-cyan flex items-center justify-center text-white text-[20px] font-bold mb-3">
          JD
        </div>
        <h2 className="text-[16px] font-semibold text-gray-900">{userProfile.name}</h2>
        <p className="text-[13px] text-gray-500 mb-2">{userProfile.email}</p>
        <button className="text-[12px] text-primary flex items-center gap-1 font-medium pb-1 border-b border-white hover:border-primary">
          <Pencil size={12} /> Edit profile
        </button>
      </div>

      <div className="flex gap-2 mt-8 mb-6">
        <div className="flex-1 bg-white border border-gray-100 rounded-[10px] p-[10px] text-center shadow-sm">
          <div className="text-[20px] font-bold text-primary">{history.length}</div>
          <div className="text-[11px] text-gray-400 font-medium">Analyses</div>
        </div>
        <div className="flex-1 bg-white border border-gray-100 rounded-[10px] p-[10px] text-center shadow-sm">
          <div className="text-[20px] font-bold text-primary">{avgScore}</div>
          <div className="text-[11px] text-gray-400 font-medium">Avg Score</div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <h3 className="text-[13px] font-semibold text-gray-900 mb-4 sticky top-0 bg-white/90 pb-2">Past Analyses</h3>
        
        <div className="space-y-3">
          {history.map((a, i) => (
            <div 
              key={i} 
              onClick={() => loadOldAnalysis(a)}
              className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 bg-gray-50/50 hover:bg-white hover:shadow-sm cursor-pointer transition-all group"
            >
              <div className="w-[32px] h-[32px] rounded-full bg-gradient-to-br from-primary to-cyan flex items-center justify-center text-white text-[12px] font-bold shadow-sm">
                {a.score}
              </div>
              
              <div className="flex-1">
                <div className="text-[12px] text-gray-400 mb-1">
                  {new Date(a.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </div>
                <div className="inline-block bg-primary/10 border border-primary/20 text-primary text-[11px] px-2 py-0.5 rounded-full font-medium">
                  {a.top_roles[0]?.role || "Unknown Role"}
                </div>
              </div>
              
              <ChevronRight size={16} className="text-gray-300 group-hover:text-primary transition-colors" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
