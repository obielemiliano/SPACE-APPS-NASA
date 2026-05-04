import { Activity, Radio, AlertTriangle, Layers } from 'lucide-react';

export default function RightPanel({ currentStep, diameter, velocity, angle, dataLayer, setDataLayer }) {
  // Dynamic physics calculation based on parameters
  // Assuming density of rock ~ 3000 kg/m^3
  const radius = diameter / 2;
  const volume = (4/3) * Math.PI * Math.pow(radius, 3);
  const mass = volume * 3000; // in kg
  
  // Kinetic Energy = 0.5 * m * v^2 (v in m/s)
  const velMS = velocity * 1000;
  const energyJoules = 0.5 * mass * Math.pow(velMS, 2);
  const energyMT = (energyJoules / 4.184e15).toFixed(2); // Megatons of TNT

  // Rough estimation of crater size
  const craterSize = ((Math.pow(energyMT, 1/3)) * 0.8).toFixed(2);
  const depth = (craterSize * 1000 * 0.3).toFixed(0);

  if (currentStep < 2) {
    return (
      <aside className="right-panel">
        <div>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Radio size={24} color="#3b82f6" />
            Deep Space Network
          </h2>
          <p>Scanning sector for Near-Earth Objects...</p>
        </div>
        
        <div style={{ marginTop: '32px', textAlign: 'center', opacity: 0.5 }}>
          <div className="radar-spinner" style={{ width: '60px', height: '60px', border: '2px solid #3b82f6', borderRadius: '50%', borderTopColor: 'transparent', animation: 'spin 2s linear infinite', margin: '0 auto' }}></div>
          <p style={{ marginTop: '16px' }}>No imminent threats detected.</p>
        </div>
        <style>{`
          @keyframes spin { 100% { transform: rotate(360deg); } }
        `}</style>
      </aside>
    );
  }

  if (currentStep === 2) {
    return (
      <aside className="right-panel" style={{ border: '1px solid #ffaa00', boxShadow: '0 0 20px rgba(255,170,0,0.2)' }}>
        <div>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ffaa00' }}>
            <AlertTriangle size={24} />
            Trajectory Warning
          </h2>
          <p>Calculating impact parameters in real-time...</p>
        </div>
        <div style={{ marginTop: '32px' }}>
          <p>Time to Impact: <strong>T-MINUS 15s</strong></p>
          <div style={{ width: '100%', height: '8px', background: '#332200', marginTop: '16px', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{ width: '100%', height: '100%', background: '#ffaa00', animation: 'shrink 15s linear forwards' }}></div>
          </div>
        </div>
        <style>{`
          @keyframes shrink { 100% { width: 0%; } }
        `}</style>
      </aside>
    );
  }

  return (
    <aside className="right-panel" style={{ border: '1px solid #ef4444', boxShadow: '0 0 30px rgba(239,68,68,0.3)' }}>
      <div>
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ef4444' }}>
          <Activity size={24} />
          Impact Analysis
        </h2>
        <p>Real-time telemetry and estimated geological consequences.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '16px' }}>
        <div style={{ background: 'rgba(239,68,68,0.1)', padding: '16px', borderRadius: '12px', border: '1px solid rgba(239,68,68,0.2)' }}>
          <div style={{ fontSize: '0.8rem', color: '#fca5a5', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Energy Released</div>
          <div style={{ fontSize: '2rem', fontWeight: '700', color: '#ef4444' }}>{energyMT} <span style={{ fontSize: '1rem' }}>MT</span></div>
          
          {/* Visual Indicator */}
          <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', marginTop: '8px', borderRadius: '3px', overflow: 'hidden' }}>
             <div style={{ width: `${Math.min(100, (energyMT / 100000) * 100)}%`, height: '100%', background: 'linear-gradient(90deg, #ef4444, #ffaa00)', boxShadow: '0 0 10px #ef4444' }}></div>
          </div>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '12px' }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Est. Crater Diameter</div>
          <div style={{ fontSize: '1.5rem', fontWeight: '700' }}>{craterSize} <span style={{ fontSize: '1rem', color: 'var(--text-secondary)' }}>km</span></div>
          
          <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', marginTop: '8px', borderRadius: '3px', overflow: 'hidden' }}>
             <div style={{ width: `${Math.min(100, (craterSize / 50) * 100)}%`, height: '100%', background: '#3b82f6', boxShadow: '0 0 10px #3b82f6' }}></div>
          </div>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '12px' }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Crater Depth</div>
          <div style={{ fontSize: '1.5rem', fontWeight: '700' }}>{depth} <span style={{ fontSize: '1rem', color: 'var(--text-secondary)' }}>m</span></div>
        </div>

        <div style={{ marginTop: '16px' }}>
          <h3 style={{ fontSize: '1rem', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Layers size={18} /> Global Data Layers
          </h3>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button 
              onClick={() => setDataLayer('none')}
              style={{ flex: 1, padding: '8px', background: dataLayer === 'none' ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '6px', color: '#fff', cursor: 'pointer' }}
            >
              Clear
            </button>
            <button 
              onClick={() => setDataLayer('thermal')}
              style={{ flex: 1, padding: '8px', background: dataLayer === 'thermal' ? 'rgba(239,68,68,0.4)' : 'rgba(255,255,255,0.05)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '6px', color: '#fff', cursor: 'pointer' }}
            >
              Thermal
            </button>
            <button 
              onClick={() => setDataLayer('dust')}
              style={{ flex: 1, padding: '8px', background: dataLayer === 'dust' ? 'rgba(156,163,175,0.4)' : 'rgba(255,255,255,0.05)', border: '1px solid rgba(156,163,175,0.3)', borderRadius: '6px', color: '#fff', cursor: 'pointer' }}
            >
              Dust Cloud
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
