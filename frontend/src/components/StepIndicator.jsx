import React from 'react';
import { Check } from 'lucide-react';

export default function StepIndicator({ currentStep }) {
  const steps = [
    { num: 1, label: 'Personal' },
    { num: 2, label: 'Skills' },
    { num: 3, label: 'Projects' },
    { num: 4, label: 'Experience' },
    { num: 5, label: 'Roles' },
  ];

  return (
    <div className="flex items-center justify-center">
      {steps.map((step, index) => {
        const isCompleted = currentStep > step.num;
        const isActive = currentStep === step.num;
        
        return (
          <React.Fragment key={step.num}>
            <div className="flex flex-col items-center relative">
              <div 
                className={`w-9 h-9 rounded-full flex items-center justify-center z-10 transition-colors ${
                  isCompleted 
                    ? 'bg-gradient-to-r from-primary to-cyan text-white' 
                    : isActive 
                      ? 'bg-white border-2 border-primary text-primary font-semibold'
                      : 'bg-white border-[1.5px] border-gray-300 text-gray-400'
                }`}
              >
                {isCompleted ? <Check size={14} strokeWidth={2} /> : <span className="text-[14px]">{step.num}</span>}
              </div>
              <span 
                className={`absolute -bottom-6 text-[11px] whitespace-nowrap ${
                  isActive ? 'text-primary font-medium' : 'text-gray-400'
                }`}
              >
                {step.label}
              </span>
            </div>
            
            {index < steps.length - 1 && (
              <div 
                className={`w-12 h-[2px] mx-2 -mt-6 transition-colors ${
                  isCompleted ? 'bg-primary' : 'bg-gray-200'
                }`}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}
