import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { CloudUpload, FolderOpen, ArrowLeft } from 'lucide-react';
import RolePill from '../components/RolePill';

const AVAILABLE_ROLES = [
  "Software Engineer", "Data Analyst", "Data Scientist", "Frontend Developer", 
  "Backend Developer", "DevOps Engineer", "ML Engineer", "Business Analyst", 
  "Product Manager", "Cloud Engineer", "Cybersecurity Analyst", "Full Stack Developer"
];

export default function UploadResume() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  
  const [file, setFile] = useState(null);
  const [selectedRoles, setSelectedRoles] = useState(new Set());
  const [isDragging, setIsDragging] = useState(false);

  const toggleRole = (role) => {
    const next = new Set(selectedRoles);
    if (next.has(role)) {
      next.delete(role);
    } else {
      next.add(role);
    }
    setSelectedRoles(next);
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const submit = () => {
    if (!file) return;
    
    navigate('/analyzing', { 
      state: { 
        inputType: 'upload', 
        file: file,
        roles: Array.from(selectedRoles)
      } 
    });
  };

  return (
    <div className="animate-fadeInUp pt-[80px] pb-16 px-4 flex flex-col items-center w-full">
      <div className="w-full max-w-[680px]">
        <h1 className="text-[32px] font-bold text-gray-900 mb-2">Upload Your Resume</h1>
        <p className="text-[14px] text-gray-500 mb-8">Accepted formats: PDF, DOCX &middot; Max size: 10MB</p>

        {/* Drop Zone */}
        <div 
          className={`w-full h-[220px] bg-white rounded-2xl border-2 border-dashed flex flex-col items-center justify-center transition-colors ${
            isDragging ? 'border-primary bg-primary/5' : 'border-primary/40'
          }`}
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
        >
          <CloudUpload size={48} className="text-primary mb-4" />
          
          {file ? (
            <div className="text-center">
              <p className="text-[16px] font-medium text-gray-800">{file.name}</p>
              <button 
                onClick={() => setFile(null)}
                className="text-[12px] text-red-500 mt-2 hover:underline"
              >
                Remove
              </button>
            </div>
          ) : (
            <>
              <p className="text-[16px] font-medium text-gray-700 mb-1">Drag & drop your file here</p>
              <p className="text-[14px] text-gray-400 mb-4">or</p>
              <button 
                onClick={() => fileInputRef.current.click()}
                className="bg-primary/10 border border-primary/30 rounded-full text-primary text-[14px] font-medium h-[38px] px-[20px] flex items-center gap-2 hover:bg-primary/20 transition-colors"
              >
                <FolderOpen size={16} /> Browse Files
              </button>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange}
                accept=".pdf,.docx" 
                className="hidden" 
              />
            </>
          )}
        </div>

        {/* Roles */}
        <div className="mt-[36px]">
          <h2 className="text-[20px] font-semibold text-gray-900 mb-1">Select Preferred Job Roles</h2>
          <p className="text-[13px] text-gray-400 mb-[16px]">Select one or more roles you are targeting.</p>
          
          <div className="flex flex-wrap gap-[8px]">
            {AVAILABLE_ROLES.map(role => (
              <RolePill 
                key={role} 
                role={role} 
                selected={selectedRoles.has(role)} 
                onClick={() => toggleRole(role)} 
              />
            ))}
          </div>
        </div>

        {/* Submit */}
        <button 
          onClick={submit}
          disabled={!file}
          className={`w-full h-[52px] rounded-full text-[16px] font-medium mt-[32px] transition-all flex items-center justify-center ${
            file 
              ? 'bg-gradient-to-r from-primary to-cyan text-white shadow-md hover:-translate-y-0.5' 
              : 'bg-gray-300 text-gray-400 cursor-not-allowed opacity-50'
          }`}
        >
          Analyze My Resume
        </button>

        <button 
          onClick={() => navigate('/get-started')}
          className="mx-auto mt-6 flex items-center gap-2 text-[14px] text-gray-500 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft size={16} /> Back
        </button>
      </div>
    </div>
  );
}
