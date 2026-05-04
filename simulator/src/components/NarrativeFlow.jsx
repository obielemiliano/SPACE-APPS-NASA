import { Target, Search, Play, Activity } from 'lucide-react';

const steps = [
  { id: 0, label: 'Explore', icon: Search },
  { id: 1, label: 'Identify', icon: Target },
  { id: 2, label: 'Simulate', icon: Play },
  { id: 3, label: 'Analyze', icon: Activity },
];

export default function NarrativeFlow({ currentStep, setStep }) {
  return (
    <nav className="narrative-flow">
      {steps.map((step) => {
        const Icon = step.icon;
        let statusClass = '';
        if (currentStep === step.id) statusClass = 'active';
        else if (currentStep > step.id) statusClass = 'completed';

        return (
          <button
            key={step.id}
            className={`step-item ${statusClass}`}
            onClick={() => setStep(step.id)}
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
          >
            <Icon size={18} />
            <span>0{step.id + 1} {step.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
