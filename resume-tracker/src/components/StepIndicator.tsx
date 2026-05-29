'use client';

import { Check } from 'lucide-react';

interface Step {
  title: string;
  description: string;
}

interface StepIndicatorProps {
  currentStep: number;
  steps: Step[];
}

export default function StepIndicator({ currentStep, steps }: StepIndicatorProps) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => {
          const isCompleted = index < currentStep;
          const isCurrent = index === currentStep;
          const isFuture = index > currentStep;

          return (
            <div key={index} className="flex items-center flex-1 last:flex-none">
              {/* Step circle + label */}
              <div className="flex flex-col items-center relative">
                {/* Circle */}
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-500 ${
                    isCompleted
                      ? 'bg-gradient-to-br from-brand-500 to-brand-600 text-white shadow-glow'
                      : isCurrent
                      ? 'bg-surface-900 border-2 border-brand-400 text-brand-400 animate-pulse-glow'
                      : 'bg-surface-700 text-surface-400 border-2 border-surface-600'
                  }`}
                >
                  {isCompleted ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    index + 1
                  )}
                </div>

                {/* Title & description - hidden on mobile */}
                <div className="hidden sm:block text-center mt-2 absolute top-full w-32">
                  <p
                    className={`text-xs font-semibold transition-colors duration-300 ${
                      isCompleted || isCurrent ? 'text-white' : 'text-surface-500'
                    }`}
                  >
                    {step.title}
                  </p>
                  <p className="text-[10px] text-surface-500 mt-0.5 line-clamp-2">
                    {step.description}
                  </p>
                </div>
              </div>

              {/* Connecting line */}
              {index < steps.length - 1 && (
                <div className="flex-1 h-0.5 mx-3 relative overflow-hidden">
                  {/* Background track */}
                  <div className="absolute inset-0 bg-surface-700 rounded-full" />
                  {/* Fill */}
                  <div
                    className={`absolute inset-y-0 left-0 rounded-full transition-all duration-700 ease-out ${
                      isCompleted
                        ? 'w-full bg-gradient-to-r from-brand-500 to-brand-400'
                        : isCurrent
                        ? 'w-1/2 bg-gradient-to-r from-brand-500 to-brand-400/50'
                        : 'w-0'
                    }`}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
