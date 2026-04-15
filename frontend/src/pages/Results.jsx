import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import CircularScore from '../components/CircularScore';
import { TrendingUp, Target, AlertCircle, Award, Lightbulb, ChevronDown, Download, RotateCcw } from 'lucide-react';
import jsPDF from 'jspdf';
import axios from 'axios';

export default function Results() {
  const navigate = useNavigate();
  const { analysisResults, userProfile } = useAppContext();
  const [expandedGaps, setExpandedGaps] = useState({});

  useEffect(() => {
    if (!analysisResults) navigate('/');
    
    // Save to DB on mount
    if (analysisResults && userProfile) {
       axios.post('http://localhost:5000/api/save-analysis', {
           ...analysisResults,
           user_id: userProfile.id,
           input_type: 'unknown'
       }).catch(err => console.error("Could not save analysis:", err));
    }
  }, [analysisResults, navigate, userProfile]);

  if (!analysisResults) return null;

  const toggleGap = (index) => {
    setExpandedGaps(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const downloadPDF = () => {
    const doc = new jsPDF();
    doc.text("CareerLens Analysis Report", 20, 20);
    doc.text(`Score: ${analysisResults.score}`, 20, 30);
    doc.text(`Cluster: ${analysisResults.cluster}`, 20, 40);
    doc.save("careerlens_report.pdf");
  };

  return (
    <div className="animate-fadeInUp pb-16">
      {/* Score Section */}
      <div className="pt-12 pb-10 flex flex-col items-center">
        <CircularScore score={analysisResults.score || 0} />
        <p className="text-[13px] text-gray-500 mt-3 mb-2">Resume Score</p>
        <span className="bg-primary/10 border border-primary/30 text-primary text-[13px] px-[14px] py-[4px] rounded-full">
          {analysisResults.tier || "Good"}
        </span>
      </div>

      <div className="max-w-[1100px] mx-auto px-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Key Strengths */}
        <div className="bg-white/85 backdrop-blur-sm rounded-2xl p-7 shadow-sm border border-white/90">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-[38px] h-[38px] rounded-full bg-gradient-to-br from-success to-cyan flex items-center justify-center">
              <TrendingUp size={20} color="white" />
            </div>
            <h3 className="text-[17px] font-semibold text-gray-900">Key Strengths</h3>
          </div>
          
          <div className="flex flex-wrap gap-2 mb-5">
            {(analysisResults.strengths || []).map((skill, i) => (
              <span key={i} className="bg-success/10 border border-success/30 text-success text-[13px] px-[14px] py-[5px] rounded-lg">
                {skill}
              </span>
            ))}
          </div>

          <h4 className="text-[13px] font-medium text-gray-400 mb-3">Highlighted Projects</h4>
          <ul className="space-y-2">
            {(analysisResults.projects || []).map((p, i) => (
               <li key={i} className="flex items-center gap-2 text-[14px] text-gray-700">
                 <span className="w-2 h-2 rounded-full bg-primary" /> {p}
               </li>
            ))}
          </ul>
        </div>

        {/* Matched Job Roles */}
        <div className="bg-white/85 backdrop-blur-sm rounded-2xl p-7 shadow-sm border border-white/90">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-[38px] h-[38px] rounded-full bg-gradient-to-br from-primary to-[#8B5CF6] flex items-center justify-center">
              <Target size={20} color="white" />
            </div>
            <h3 className="text-[17px] font-semibold text-gray-900">Matched Job Roles</h3>
          </div>

          <div className="space-y-[1px] bg-gray-50/50 rounded-lg">
            {(analysisResults.matched_roles || []).map((role, i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-white border-b border-gray-100 last:border-0 rounded-lg">
                <div className={`w-[22px] h-[22px] rounded-full flex items-center justify-center text-[11px] font-semibold ${
                  i < 3 ? 'bg-gradient-to-br from-primary to-cyan text-white' : 'bg-gray-200 text-gray-500'
                }`}>
                  {i + 1}
                </div>
                <div className="flex-1 text-[14px] font-medium text-gray-900">{role.role}</div>
                <div className="w-[120px] h-[5px] bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-primary to-cyan" style={{ width: `${role.confidence * 100}%` }} />
                </div>
                <div className="text-[13px] font-medium text-primary w-8 text-right">
                  {Math.round(role.confidence * 100)}%
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skill Gap Analysis */}
        <div className="col-span-1 md:col-span-2 bg-white/85 backdrop-blur-sm rounded-2xl p-7 shadow-sm border border-white/90">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-[38px] h-[38px] rounded-full bg-gradient-to-br from-[#FF6B9D] to-[#F43F5E] flex items-center justify-center">
              <AlertCircle size={20} color="white" />
            </div>
            <h3 className="text-[17px] font-semibold text-gray-900">Skill Gap Analysis</h3>
          </div>

          <div className="space-y-2">
            {(analysisResults.skill_gaps || []).map((gap, i) => (
              <div key={i} className="border border-gray-100 rounded-xl bg-white overflow-hidden">
                <div 
                  className="flex items-center gap-4 p-4 cursor-pointer hover:bg-gray-50/50" 
                  onClick={() => toggleGap(i)}
                >
                  <div className="flex-1 text-[15px] font-medium text-gray-900">{gap.role}</div>
                  <div className="bg-success/10 border border-success/25 text-success text-[13px] px-[10px] py-[3px] rounded-full font-medium flex items-center gap-2">
                    {gap.match_pct}% Match
                  </div>
                  <div className="w-[120px] h-[5px] bg-gray-200 rounded-full overflow-hidden hidden sm:block">
                    <div className="h-full bg-success" style={{ width: `${gap.match_pct}%` }} />
                  </div>
                  <ChevronDown className={`text-gray-400 transition-transform ${expandedGaps[i] ? 'rotate-180' : ''}`} size={18} />
                </div>
                
                {expandedGaps[i] && (
                  <div className="p-4 pt-0 bg-gray-50/30 border-t border-gray-50">
                    <p className="text-[13px] font-medium text-gray-500 mb-2">Missing Skills</p>
                    <div className="flex flex-wrap gap-2">
                      {gap.missing.map((s, idx) => (
                        <span key={idx} className="bg-white border border-gray-200 text-gray-700 text-[13px] px-3 py-1 rounded-full shadow-sm">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Experience Level */}
        <div className="col-span-1 md:col-span-2 bg-white/85 backdrop-blur-sm rounded-2xl p-7 shadow-sm border border-white/90">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-[38px] h-[38px] rounded-full bg-gradient-to-br from-[#F59E0B] to-[#EF4444] flex items-center justify-center">
              <Award size={20} color="white" />
            </div>
            <h3 className="text-[17px] font-semibold text-gray-900">Experience Level</h3>
          </div>

          <div className="flex items-center justify-center relative my-8">
            {/* Track */}
            <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 flex items-center w-full max-w-[400px]">
               <div className={`h-[4px] flex-1 ${analysisResults.cluster === 'Beginner' ? 'bg-gray-200' : 'bg-gradient-to-r from-primary to-cyan'}`}></div>
               <div className={`h-[4px] flex-1 ${analysisResults.cluster === 'Advanced' ? 'bg-gradient-to-r from-cyan to-primary' : 'bg-gray-200'}`}></div>
            </div>

            {/* Nodes */}
            <div className="flex justify-between w-full max-w-[500px] z-10 relative px-4">
               {["Beginner", "Intermediate", "Advanced"].map((level, i) => {
                 const isPassed = level === analysisResults.cluster || (analysisResults.cluster === 'Advanced' && level === 'Intermediate');
                 const isActive = level === analysisResults.cluster;

                 return (
                   <div key={level} className="flex flex-col items-center">
                     <div className={`w-[52px] h-[52px] rounded-full flex items-center justify-center shadow-sm transition-all ${
                       isActive 
                         ? 'bg-gradient-to-br from-primary to-cyan shadow-[0_0_0_6px_rgba(108,99,255,0.15)] ring-4 ring-white' 
                         : isPassed ? 'bg-gradient-to-br from-primary to-cyan border-2 border-white' : 'bg-white border-2 border-gray-300'
                     }`}>
                       {/* Icon placeholder based on level */}
                       {level === 'Beginner' && <span className={isActive || isPassed ? "text-white" : "text-gray-400"}>🌱</span>}
                       {level === 'Intermediate' && <span className={isActive || isPassed ? "text-white" : "text-gray-400"}>🔥</span>}
                       {level === 'Advanced' && <span className={isActive || isPassed ? "text-white" : "text-gray-400"}>🏆</span>}
                     </div>
                     <span className={`text-[12px] mt-3 ${isActive ? 'text-primary font-bold' : 'text-gray-500 font-medium'}`}>
                       {level}
                     </span>
                   </div>
                 )
               })}
            </div>
          </div>

          <p className="text-[22px] font-bold text-gray-900 text-center mt-6">You are {analysisResults.cluster}</p>
          <p className="text-[14px] text-gray-500 text-center max-w-[460px] mx-auto mt-2">
            Based on your skills and experience, you fall into the {analysisResults.cluster.toLowerCase()} category.
          </p>
        </div>

        {/* Actionable Recommendations */}
        <div className="col-span-1 md:col-span-2 bg-white/85 backdrop-blur-sm rounded-2xl p-7 shadow-sm border border-white/90">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-[38px] h-[38px] rounded-full bg-gradient-to-br from-primary to-cyan flex items-center justify-center">
              <Lightbulb size={20} color="white" />
            </div>
            <h3 className="text-[17px] font-semibold text-gray-900">Actionable Recommendations</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-[14px] font-semibold text-primary mb-4">Recommended Courses</h4>
              <div className="space-y-4">
                {(analysisResults.recommendations?.courses || []).map((c, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="mt-1 w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                    <div>
                      <p className="text-[14px] font-medium text-gray-900 leading-tight">{c.title}</p>
                      <p className="text-[13px] text-gray-500 mt-1">{c.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-[14px] font-semibold text-primary mb-4">Resume Tips</h4>
              <div className="space-y-4">
                {(analysisResults.recommendations?.resume_tips || []).map((t, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="mt-1 w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                    <div>
                      <p className="text-[14px] font-medium text-gray-900 leading-tight">{t.title}</p>
                      <p className="text-[13px] text-gray-500 mt-1">{t.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-10 flex justify-center gap-4 px-4">
        <button className="btn-ghost h-[44px] px-6 gap-2" onClick={() => navigate('/get-started')}>
          <RotateCcw size={18} /> Re-Analyze
        </button>
        <button className="btn-primary h-[44px] px-6 gap-2" onClick={downloadPDF}>
          <Download size={18} /> Download Report
        </button>
        <button className="btn-ghost h-[44px] px-6" onClick={() => navigate('/')}>
          Back to Home
        </button>
      </div>
    </div>
  );
}
