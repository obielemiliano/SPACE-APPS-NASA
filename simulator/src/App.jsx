import { useState } from 'react';
import Sidebar from './components/Sidebar';
import RightPanel from './components/RightPanel';
import SimulationCanvas from './components/SimulationCanvas';
import NarrativeFlow from './components/NarrativeFlow';
import './App.css';

function App() {
  const [currentStep, setCurrentStep] = useState(0); // 0: Explore, 1: Identify, 2: Simulate, 3: Analyze
  const [diameter, setDiameter] = useState(100);
  const [velocity, setVelocity] = useState(20);
  const [angle, setAngle] = useState(45);
  const [dataLayer, setDataLayer] = useState('none'); // 'none', 'thermal', 'dust'

  return (
    <div className="app-container">
      {/* Background stars / gradient */}
      <div className="space-background"></div>

      {/* Top Narrative Navigation */}
      <NarrativeFlow currentStep={currentStep} setStep={setCurrentStep} />

      <main className="main-layout">
        <Sidebar 
          currentStep={currentStep} 
          setStep={setCurrentStep} 
          diameter={diameter} setDiameter={setDiameter}
          velocity={velocity} setVelocity={setVelocity}
          angle={angle} setAngle={setAngle}
        />
        
        <div className="center-panel">
          <SimulationCanvas 
            currentStep={currentStep} 
            setStep={setCurrentStep} 
            diameter={diameter} 
            velocity={velocity} 
            dataLayer={dataLayer} 
          />
        </div>

        <RightPanel 
          currentStep={currentStep} 
          diameter={diameter}
          velocity={velocity}
          angle={angle}
          dataLayer={dataLayer}
          setDataLayer={setDataLayer}
        />
      </main>
    </div>
  );
}

export default App;
