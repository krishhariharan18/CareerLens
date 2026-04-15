import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FileSearch, Target, TrendingUp, ChevronDown } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="animate-fadeInUp pt-[140px] pb-[80px]">
      {/* Hero Section */}
      <div className="flex flex-col items-center text-center px-4">
        {/* Eyebrow Pill */}
        <div className="bg-primary/10 border border-primary/25 text-primary text-[13px] px-[18px] py-[6px] rounded-full mb-6 font-medium">
          AI-Powered Career Intelligence
        </div>
        
        {/* H1 */}
        <h1 className="text-[56px] font-bold text-gray-900 leading-[1.2] tracking-tight">
          Unlock Your <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan italic">Career</span> Potential
        </h1>
        
        {/* Subtext */}
        <p className="text-[16px] text-gray-500 max-w-[520px] mx-auto mt-5 mb-9 leading-relaxed">
          Get a data-driven analysis of your resume, discover matched job roles, identify skill gaps, and receive personalized recommendations — all in seconds.
        </p>
        
        {/* Button Row */}
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/get-started')}
            className="btn-primary h-12 px-7"
          >
            Get Started &rarr;
          </button>
          <button className="btn-ghost h-12 px-7">
            See How It Works
          </button>
        </div>
        
        {/* Scroll Indicator */}
        <div className="mt-12 text-gray-400 animate-bounce">
          <ChevronDown size={24} strokeWidth={1.8} />
        </div>
      </div>

      {/* Feature Cards */}
      <div className="max-w-[1100px] mx-auto mt-[80px] px-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white/85 backdrop-blur-sm rounded-2xl shadow-[0_2px_16px_rgba(108,99,255,0.08)] border border-white/90 p-[32px] hover:-translate-y-1 transition-transform">
          <div className="w-[52px] h-[52px] rounded-full bg-gradient-to-br from-[#6C63FF] to-[#8B5CF6] flex items-center justify-center mb-5">
            <FileSearch size={22} color="white" />
          </div>
          <h3 className="text-[18px] font-semibold text-gray-900 mb-2">Resume Scoring</h3>
          <p className="text-[14px] text-gray-500">Advanced ML models evaluate your resume against industry standards and formatting best practices.</p>
        </div>
        
        <div className="bg-white/85 backdrop-blur-sm rounded-2xl shadow-[0_2px_16px_rgba(108,99,255,0.08)] border border-white/90 p-[32px] hover:-translate-y-1 transition-transform">
          <div className="w-[52px] h-[52px] rounded-full bg-cyan flex items-center justify-center mb-5">
            <Target size={22} color="white" />
          </div>
          <h3 className="text-[18px] font-semibold text-gray-900 mb-2">Role Matching</h3>
          <p className="text-[14px] text-gray-500">Discover which job titles align perfectly with your unique combination of skills and experience.</p>
        </div>
        
        <div className="bg-white/85 backdrop-blur-sm rounded-2xl shadow-[0_2px_16px_rgba(108,99,255,0.08)] border border-white/90 p-[32px] hover:-translate-y-1 transition-transform">
          <div className="w-[52px] h-[52px] rounded-full bg-gradient-to-br from-[#FF6B9D] to-[#F43F5E] flex items-center justify-center mb-5">
            <TrendingUp size={22} color="white" />
          </div>
          <h3 className="text-[18px] font-semibold text-gray-900 mb-2">Skill Gap Analysis</h3>
          <p className="text-[14px] text-gray-500">Identify exactly what technical and soft skills you're missing to land your dream target roles.</p>
        </div>
      </div>

      {/* How It Works */}
      <div className="mt-[100px] flex flex-col items-center w-full px-4" id="how-it-works">
        <div className="bg-primary/10 border border-primary/25 text-primary text-[13px] px-[18px] py-[6px] rounded-full mb-12 font-medium">
          How It Works
        </div>
        
        <div className="flex flex-col md:flex-row items-start justify-center max-w-[900px] w-full relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-[24px] left-[10%] right-[10%] h-[1px] border-t border-dashed border-primary/30 z-0"></div>
          
          {[
            { num: 1, title: 'Upload or Enter', desc: 'Provide your resume document or enter your details manually.' },
            { num: 2, title: 'AI Analysis', desc: 'Our ML models extract and score your profile features.' },
            { num: 3, title: 'View Results', desc: 'Get a comprehensive breakdown of your strengths & gaps.' },
            { num: 4, title: 'Take Action', desc: 'Follow personalized recommendations to improve.' }
          ].map((step, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center text-center relative z-10 px-4 mt-8 md:mt-0">
              <div className="w-[48px] h-[48px] rounded-full bg-gradient-to-br from-primary to-cyan flex items-center justify-center text-white text-[18px] font-bold mb-4 shadow-md bg-white border border-white">
                {step.num}
              </div>
              <h4 className="text-[15px] font-semibold text-gray-900 mb-1">{step.title}</h4>
              <p className="text-[13px] text-gray-500 line-clamp-3">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
      
      {/* Footer */}
      <div className="mt-[64px] pb-[32px] text-center text-[13px] text-gray-400">
        CareerLens — AI-powered career intelligence
      </div>
    </div>
  );
}
