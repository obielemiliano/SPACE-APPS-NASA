export default function Sidebar({ currentStep, setStep, diameter, setDiameter, velocity, setVelocity, angle, setAngle }) {

  return (
    <aside className="sidebar">
      <div>
        <h2>Impact Parameters</h2>
        <p>Define the physical characteristics of the incoming NEO.</p>
      </div>

      <div className="control-group" style={{ marginTop: '24px' }}>
        <label>Diameter (m) - {diameter}m</label>
        <input 
          type="range" 
          min="10" 
          max="1000" 
          value={diameter} 
          onChange={(e) => setDiameter(e.target.value)} 
        />
      </div>

      <div className="control-group">
        <label>Velocity (km/s) - {velocity} km/s</label>
        <input 
          type="range" 
          min="10" 
          max="70" 
          value={velocity} 
          onChange={(e) => setVelocity(e.target.value)} 
        />
      </div>

      <div className="control-group">
        <label>Impact Angle (°) - {angle}°</label>
        <input 
          type="range" 
          min="10" 
          max="90" 
          value={angle} 
          onChange={(e) => setAngle(e.target.value)} 
        />
      </div>

      <div style={{ marginTop: 'auto' }}>
        <button 
          className="btn-primary" 
          style={{ width: '100%' }}
          onClick={() => setStep(2)} // Move to Simulate
        >
          INITIATE IMPACT
        </button>
      </div>
    </aside>
  );
}
