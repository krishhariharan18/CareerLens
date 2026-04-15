import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, FileText, ArrowRight, ArrowLeft } from 'lucide-react';

export default function GetStarted() {
  const navigate = useNavigate();

  return (
    <div className="animate-fadeInUp pt-[100px] px-4 flex flex-col items-center w-full">
      <h1 className="text-[36px] font-bold text-gray-900 text-center tracking-tight">
        How would you like to begin?
      </h1>
      <p className="text-[16px] text-gray-500 text-center mt-3 mb-[48px]">
        Choose your preferred input method to get started with your career analysis.
      </p>

      <div className="flex flex-col md:flex-row gap-8 justify-center items-stretch max-w-[1000px] w-full">
        {/* Upload Resume Card */}
        <div 
          onClick={() => navigate('/upload-resume')}
          className="flex-1 w-full max-w-[480px] bg-white/85 backdrop-blur-sm border border-white p-[40px] rounded-[20px] shadow-[0_2px_16px_rgba(108,99,255,0.08)] cursor-pointer group hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(108,99,255,0.12)] transition-all duration-300 relative flex flex-col"
        >
          {/* Badge */}
          <div className="absolute top-[40px] right-[40px] bg-success/10 border border-success/30 text-success text-[11px] font-medium px-[10px] py-[3px] rounded-full">
            Recommended
          </div>

          <div className="w-[72px] h-[72px] rounded-full bg-gradient-to-br from-[#6C63FF] to-[#8B5CF6] flex items-center justify-center">
            <Upload size={28} color="white" />
          </div>

          <h2 className="text-[22px] font-bold text-gray-900 mt-[20px]">Upload Resume</h2>
          <p className="text-[14px] text-gray-500 leading-[1.6] mt-[10px] flex-grow">
            Upload your existing resume file. We'll automatically extract your skills, experience, and education to provide an instant analysis.
          </p>

          <div className="flex gap-2 mt-[16px]">
            <span className="bg-primary/5 border border-primary/20 text-primary text-[12px] px-[12px] py-[4px] rounded-full">PDF</span>
            <span className="bg-primary/5 border border-primary/20 text-primary text-[12px] px-[12px] py-[4px] rounded-full">DOCX</span>
          </div>

          <div className="absolute bottom-[40px] right-[40px] w-[32px] h-[32px] rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors">
            <ArrowRight size={16} className="text-primary group-hover:text-white transition-colors" />
          </div>
        </div>

        {/* Manually Enter Card */}
        <div 
          onClick={() => navigate('/manual-entry')}
          className="flex-1 w-full max-w-[480px] bg-white/85 backdrop-blur-sm border border-white p-[40px] rounded-[20px] shadow-[0_2px_16px_rgba(108,99,255,0.08)] cursor-pointer group hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(108,99,255,0.12)] transition-all duration-300 relative flex flex-col"
        >
          <div className="w-[72px] h-[72px] rounded-full bg-cyan flex items-center justify-center">
            <FileText size={28} color="white" />
          </div>

          <h2 className="text-[22px] font-bold text-gray-900 mt-[20px]">Manually Enter Details</h2>
          <p className="text-[14px] text-gray-500 leading-[1.6] mt-[10px] flex-grow">
            Don't have a resume handy? Fill in our step-by-step form with your information to get a fresh perspective on your career standing.
          </p>

          <div className="mt-[16px] text-[12px] text-gray-400 font-medium">
            5 steps &middot; ~8 min
          </div>

          <div className="absolute bottom-[40px] right-[40px] w-[32px] h-[32px] rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-colors">
            <ArrowRight size={16} className="text-primary group-hover:text-white transition-colors" />
          </div>
        </div>
      </div>

      <button 
        onClick={() => navigate('/')}
        className="mt-[48px] flex items-center gap-2 text-[14px] text-gray-500 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft size={16} /> Back to Home
      </button>
    </div>
  );
}
