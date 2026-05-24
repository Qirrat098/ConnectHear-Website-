import React from 'react';
import './HighFidelity.css';
import lightImg from '../../assets/light.svg';

const HighFidelity: React.FC = () => {
  return (
    <section className="hifi" id="hifi" aria-label="High Fidelity Wire Frames section">
      <div className="hifi__container">
        <h2 className="hifi__section-title">High Fidelity Wire Frames</h2>

        <div className="hifi__card">
          <div className="hifi__image-wrapper">
            <img 
              src={lightImg} 
              alt="High Fidelity Mobile Wire Frames Collage" 
              className="hifi__image"
              loading="lazy"
            />
          </div>

          <div className="hifi__link-container">
            <a 
              href="https://www.figma.com/proto/FDoLNOxN56QWtV12O3Oef4/connecthear-prototyping?node-id=118-2988&t=Lh3hDxsVA0MdzEJN-1&scaling=scale-down&content-scaling=fixed&page-id=118%3A2393&starting-point-node-id=118%3A3371" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hifi__link"
            >
              Link to Prototype
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HighFidelity;
