import React from 'react';
import './Wireframes.css';
import flow1 from '../../assets/flow 1 1.svg';
import flow2 from '../../assets/flow 2 2.svg';
import up1 from '../../assets/up 1.svg';
import up2 from '../../assets/up 2.svg';
import upf from '../../assets/upf.svg';

const Wireframes: React.FC = () => {
  return (
    <section className="wf" id="wf" aria-label="Wireframes section">
      <div className="wf__container">
        <h2 className="wf__section-title">Wireframes</h2>

        <div className="wf__card">
          
          {/* Section 1: Low-fidelity Wire Frames */}
          <div className="wf__section">
            <div className="wf__grid">
              <div className="wf__flow-container">
                <img 
                  src={flow1} 
                  alt="Low-fidelity Wireframe Flow 1" 
                  className="wf__flow-image"
                  loading="lazy"
                />
              </div>
              <div className="wf__flow-container">
                <img 
                  src={flow2} 
                  alt="Low-fidelity Wireframe Flow 2" 
                  className="wf__flow-image"
                  loading="lazy"
                />
              </div>
            </div>
            <h3 className="wf__caption">Low-fidelity Wire Frames</h3>
          </div>

          {/* Section 2: Mid-fidelity Wire Frames & Prototyping */}
          <div className="wf__section">
            <div className="wf__grid">
              <div className="wf__flow-container">
                <img 
                  src={up1} 
                  alt="Mid-fidelity Wireframe Flow 1" 
                  className="wf__flow-image"
                  loading="lazy"
                />
              </div>
              <div className="wf__flow-container">
                <img 
                  src={up2} 
                  alt="Mid-fidelity Wireframe Flow 2" 
                  className="wf__flow-image"
                  loading="lazy"
                />
              </div>
            </div>
            <h3 className="wf__caption">Mid-fidelity Wire Frames and Prototyping</h3>
          </div>

          {/* Section 3: Mid-fidelity Prototype for Usability Testing */}
          <div className="wf__section">
            <div className="wf__flow-container wf__flow-container--full">
              <img 
                src={upf} 
                alt="Mid-fidelity Prototype Flowchart" 
                className="wf__flow-image wf__flow-image--full"
                loading="lazy"
              />
            </div>
            <h3 className="wf__caption">Mid-fidelity Prototype used for Usability Testing</h3>
          </div>

          <div className="wf__hint">
            <span>💡 Tip: You can scroll horizontally inside each panel to view the full flowchart details.</span>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Wireframes;
