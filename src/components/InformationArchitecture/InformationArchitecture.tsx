import React from 'react';
import './InformationArchitecture.css';
import flowchart from '../../assets/Upgraded Information Architecture.png';

const InformationArchitecture: React.FC = () => {
  return (
    <section className="ia" id="ia" aria-label="Information Architecture section">
      <div className="ia__container">
        <h2 className="ia__section-title">Information Architecture</h2>
        
        <p className="ia__description">
          To create a more seamless and accessible communication experience, the app structure 
          was reorganized to improve navigation, reduce friction, and create clearer 
          communication flows for users.
        </p>

        <div className="ia__card">
          <div className="ia__image-container">
            <img 
              src={flowchart} 
              alt="Upgraded Information Architecture Flowchart" 
              className="ia__image"
              loading="lazy"
            />
          </div>
          <div className="ia__hint">
            <span>💡 Tip: You can scroll horizontally to view the full details of the flowchart.</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InformationArchitecture;
