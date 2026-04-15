import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, ArrowLeft, Plus, X } from 'lucide-react';
import StepIndicator from '../components/StepIndicator';
import RolePill from '../components/RolePill';

const AVAILABLE_ROLES = [
  "Software Engineer", "Data Analyst", "Data Scientist", "Frontend Developer", 
  "Backend Developer", "DevOps Engineer", "ML Engineer", "Business Analyst", 
  "Product Manager", "Cloud Engineer", "Cybersecurity Analyst", "Full Stack Developer"
];

export default function ManualEntry() {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(1);
  
  // States spanning the form
  const [personal, setPersonal] = useState({ name: '', email: '', phone: '', location: '', linkedin: '', github: '', degree: '', institution: '', field: '', gpa: '', year: '' });
  const [technicalSkills, setTechnicalSkills] = useState([]);
  const [softSkills, setSoftSkills] = useState([]);
  const [newSkill, setNewSkill] = useState({ type: 'tech', val: '' });
  const [projects, setProjects] = useState([]);
  const [experiences, setExperiences] = useState([]);
  const [selectedRoles, setSelectedRoles] = useState(new Set());

  const handleNext = () => {
    if (activeStep < 5) setActiveStep(prev => prev + 1);
    else submit();
  };
  
  const handleBack = () => {
    if (activeStep > 1) setActiveStep(prev => prev - 1);
    else navigate('/get-started');
  };

  const submit = () => {
    navigate('/analyzing', {
      state: {
        inputType: 'manual',
        data: {
          personal,
          technical_skills: technicalSkills,
          soft_skills: softSkills,
          projects,
          experiences,
          roles: Array.from(selectedRoles)
        }
      }
    });
  };

  const addSkill = (type) => {
    if (!newSkill.val.trim()) return;
    if (type === 'tech') setTechnicalSkills([...technicalSkills, newSkill.val.trim()]);
    else setSoftSkills([...softSkills, newSkill.val.trim()]);
    setNewSkill({ type: 'tech', val: '' });
  };
  
  const removeSkill = (type, val) => {
    if (type === 'tech') setTechnicalSkills(technicalSkills.filter(s => s !== val));
    else setSoftSkills(softSkills.filter(s => s !== val));
  };

  const addEmptyProject = () => {
    setProjects([...projects, { title: '', desc: '', duration: '', url: '' }]);
  };

  const addEmptyExperience = () => {
    setExperiences([...experiences, { company: '', role: '', start: '', end: '', desc: '', achievements: '' }]);
  };

  return (
    <div className="animate-fadeInUp pt-[40px] pb-24 px-4 flex flex-col items-center w-full">
      <div className="text-[12px] text-gray-400 mb-[24px]">
        Home › Get Started › Manual Entry
      </div>
      
      <StepIndicator currentStep={activeStep} />
      
      <div className="w-full max-w-[540px] bg-white rounded-[20px] shadow-sm border border-gray-100 p-[40px] mt-[24px]">
        {/* Step 1: Personal */}
        {activeStep === 1 && (
          <div>
            <h2 className="text-[22px] font-bold text-gray-900 mb-1">Personal & Education</h2>
            <p className="text-[14px] text-gray-500 mb-6">Tell us about yourself and your educational background</p>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[13px] font-medium text-gray-700 mb-1">Full Name</label>
                <input type="text" className="input-field" placeholder="John Doe" value={personal.name} onChange={e => setPersonal({...personal, name: e.target.value})} />
              </div>
              <div>
                <label className="block text-[13px] font-medium text-gray-700 mb-1">Email Address</label>
                <input type="email" className="input-field" placeholder="john@example.com" value={personal.email} onChange={e => setPersonal({...personal, email: e.target.value})} />
              </div>
              <div>
                <label className="block text-[13px] font-medium text-gray-700 mb-1">Phone Number</label>
                <input type="text" className="input-field" placeholder="+1 (555) 000-0000" />
              </div>
              <div>
                <label className="block text-[13px] font-medium text-gray-700 mb-1">Location</label>
                <input type="text" className="input-field" placeholder="New York, NY" />
              </div>
              <div className="col-span-2">
                <label className="block text-[13px] font-medium text-gray-700 mb-1">LinkedIn Profile URL</label>
                <input type="url" className="input-field" placeholder="https://linkedin.com/in/..." />
              </div>
              <div className="col-span-2">
                <label className="block text-[13px] font-medium text-gray-700 mb-1">Portfolio/GitHub URL</label>
                <input type="url" className="input-field" placeholder="https://github.com/..." />
              </div>
            </div>
            
            <div className="mt-6 pt-6 border-t border-gray-100 grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[13px] font-medium text-gray-700 mb-1">Degree</label>
                <select className="input-field"><option>Bachelor's</option><option>Master's</option></select>
              </div>
              <div>
                <label className="block text-[13px] font-medium text-gray-700 mb-1">Institution Name</label>
                <input type="text" className="input-field" placeholder="University of..." />
              </div>
              <div className="col-span-2 grid grid-cols-3 gap-4">
                <div className="col-span-1">
                  <label className="block text-[13px] font-medium text-gray-700 mb-1">Field of Study</label>
                  <input type="text" className="input-field" placeholder="Computer Science" />
                </div>
                <div className="col-span-1">
                  <label className="block text-[13px] font-medium text-gray-700 mb-1">CGPA/Percentage</label>
                  <input type="text" className="input-field" placeholder="3.8/4.0" />
                </div>
                <div className="col-span-1">
                  <label className="block text-[13px] font-medium text-gray-700 mb-1">Grad Year</label>
                  <input type="text" className="input-field" placeholder="2024" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Skills */}
        {activeStep === 2 && (
          <div>
            <h2 className="text-[22px] font-bold text-gray-900 mb-1">Skills</h2>
            <p className="text-[14px] text-gray-500 mb-6">Add your technical and soft skills</p>
            
            <div className="mb-6">
              <label className="block text-[14px] font-semibold text-gray-900 mb-2">Technical Skills</label>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  className="input-field flex-1" 
                  placeholder="e.g. React, Python, AWS" 
                  value={newSkill.type === 'tech' ? newSkill.val : ''}
                  onChange={e => setNewSkill({ type: 'tech', val: e.target.value })}
                  onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addSkill('tech'); } }}
                />
                <button type="button" onClick={() => addSkill('tech')} className="btn-primary h-12 w-20 rounded-xl">Add</button>
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {technicalSkills.map(skill => (
                  <span key={skill} className="bg-primary/10 border border-primary/20 text-primary text-[13px] rounded-full px-3 py-1 flex items-center gap-1">
                    {skill} <X size={14} className="cursor-pointer" onClick={() => removeSkill('tech', skill)} />
                  </span>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[14px] font-semibold text-gray-900 mb-2">Soft Skills</label>
              <div className="flex gap-2">
                <input 
                  type="text" 
                  className="input-field flex-1" 
                  placeholder="e.g. Leadership, Communication" 
                  value={newSkill.type === 'soft' ? newSkill.val : ''}
                  onChange={e => setNewSkill({ type: 'soft', val: e.target.value })}
                  onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addSkill('soft'); } }}
                />
                <button type="button" onClick={() => addSkill('soft')} className="btn-primary h-12 w-20 rounded-xl">Add</button>
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {softSkills.map(skill => (
                  <span key={skill} className="bg-primary/10 border border-primary/20 text-primary text-[13px] rounded-full px-3 py-1 flex items-center gap-1">
                    {skill} <X size={14} className="cursor-pointer" onClick={() => removeSkill('soft', skill)} />
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Projects */}
        {activeStep === 3 && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-[22px] font-bold text-gray-900 mb-1">Projects</h2>
                <p className="text-[14px] text-gray-500">Showcase your best projects</p>
              </div>
              <button type="button" onClick={addEmptyProject} className="btn-ghost h-[38px] px-4 text-[13px] rounded-full gap-1">
                <Plus size={14} /> Add Project
              </button>
            </div>
            
            {projects.length === 0 ? (
              <div className="text-center py-8 text-gray-400 text-[14px]">No projects added yet.</div>
            ) : (
              <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                {projects.map((proj, i) => (
                  <div key={i} className="border border-gray-200 rounded-xl p-5 relative">
                    <button type="button" onClick={() => setProjects(projects.filter((_, idx) => idx !== i))} className="absolute top-4 right-4 text-gray-400 hover:text-red-500">
                      <X size={16} />
                    </button>
                    <div className="mb-3">
                      <label className="block text-[13px] font-medium text-gray-700 mb-1">Project Title</label>
                      <input type="text" className="input-field" placeholder="e.g. E-commerce Platform" 
                        value={proj.title} onChange={e => {
                          const newP = [...projects]; newP[i].title = e.target.value; setProjects(newP);
                        }}
                      />
                    </div>
                    <div className="mb-3">
                      <label className="block text-[13px] font-medium text-gray-700 mb-1">Description</label>
                      <textarea className="w-full h-[100px] p-3 text-[14px] border border-gray-200 rounded-xl resize-none focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="Describe the project..."></textarea>
                    </div>
                    <div className="mb-3">
                      <label className="block text-[13px] font-medium text-gray-700 mb-1">Duration</label>
                      <select className="input-field"><option>Less than 1 month</option><option>1-3 months</option><option>3-6 months</option><option>6+ months</option></select>
                    </div>
                    <div>
                      <label className="block text-[13px] font-medium text-gray-700 mb-1">Project URL (Optional)</label>
                      <input type="text" className="input-field" placeholder="https://" />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Step 4: Experience */}
        {activeStep === 4 && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-[22px] font-bold text-gray-900 mb-1">Experience</h2>
                <p className="text-[14px] text-gray-500">Add your work experience</p>
              </div>
              <button type="button" onClick={addEmptyExperience} className="btn-ghost h-[38px] px-4 text-[13px] rounded-full gap-1">
                <Plus size={14} /> Add Experience
              </button>
            </div>
            
            {experiences.length === 0 ? (
              <div className="text-center py-8 text-gray-400 text-[14px]">No experience added yet.</div>
            ) : (
              <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                {experiences.map((exp, i) => (
                  <div key={i} className="border border-gray-200 rounded-xl p-5 relative">
                    <button type="button" onClick={() => setExperiences(experiences.filter((_, idx) => idx !== i))} className="absolute top-4 right-4 text-gray-400 hover:text-red-500">
                      <X size={16} />
                    </button>
                    <div className="grid grid-cols-2 gap-3 mb-3">
                      <div>
                        <label className="block text-[13px] font-medium text-gray-700 mb-1">Company Name</label>
                        <input type="text" className="input-field" placeholder="e.g. Google" />
                      </div>
                      <div>
                        <label className="block text-[13px] font-medium text-gray-700 mb-1">Role/Title</label>
                        <input type="text" className="input-field" placeholder="e.g. Software Engineer" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 mb-3">
                      <div>
                        <label className="block text-[13px] font-medium text-gray-700 mb-1">Start Date</label>
                        <input type="text" className="input-field" placeholder="Jan 2022" />
                      </div>
                      <div>
                        <label className="block text-[13px] font-medium text-gray-700 mb-1">End Date</label>
                        <input type="text" className="input-field" placeholder="Present" />
                      </div>
                    </div>
                    <div className="mb-3">
                      <label className="block text-[13px] font-medium text-gray-700 mb-1">Job Description</label>
                      <textarea className="w-full h-[80px] p-3 text-[14px] border border-gray-200 rounded-xl resize-none focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none" placeholder="Responsibilities..."></textarea>
                    </div>
                    <div>
                      <label className="block text-[13px] font-medium text-gray-700 mb-1">Key Achievements</label>
                      <textarea className="w-full h-[80px] p-3 text-[14px] border border-gray-200 rounded-xl resize-none focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none" placeholder="Impact..."></textarea>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Step 5: Roles */}
        {activeStep === 5 && (
          <div>
            <h2 className="text-[22px] font-bold text-gray-900 mb-1">Job Role Preferences</h2>
            <p className="text-[14px] text-gray-500 mb-6">Select the roles you are targeting</p>
            
            <div className="flex flex-wrap gap-2">
              {AVAILABLE_ROLES.map(role => (
                <RolePill 
                  key={role} 
                  role={role} 
                  selected={selectedRoles.has(role)} 
                  onClick={() => {
                    const next = new Set(selectedRoles);
                    if (next.has(role)) next.delete(role);
                    else next.add(role);
                    setSelectedRoles(next);
                  }} 
                />
              ))}
            </div>
          </div>
        )}

        {/* Navigation row inside card */}
        <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-100">
          <button 
            type="button"
            onClick={handleBack}
            className="btn-ghost h-[44px] px-6 text-[14px]"
          >
            Back
          </button>
          <button 
            type="button"
            onClick={handleNext}
            className="btn-primary h-[44px] px-8 text-[14px] font-medium"
          >
            {activeStep === 5 ? 'Analyze My Profile \u2192' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  );
}
