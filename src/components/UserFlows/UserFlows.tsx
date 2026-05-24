import React, { useState } from 'react';
import './UserFlows.css';
import uf1 from '../../assets/UF1.svg';
import uf2 from '../../assets/UF2.svg';
import uf3 from '../../assets/UF3.svg';

interface UserFlowSlide {
  id: number;
  flowTitle: string;
  image: string;
  altText: string;
}

const UserFlows: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState<number>(0);

  const slides: UserFlowSlide[] = [
    {
      id: 1,
      flowTitle: 'User Flow 1: Interpreter Flow',
      image: uf1,
      altText: 'Interpreter App User Flow Diagram',
    },
    {
      id: 2,
      flowTitle: 'User Flow 2: Deaf User Flow',
      image: uf2,
      altText: 'Deaf User App Flow Diagram',
    },
    {
      id: 3,
      flowTitle: 'User Flow 3: Complete App Navigation Route',
      image: uf3,
      altText: 'Core App Navigation and Connection Flows',
    },
  ];

  const current = slides[activeSlide];

  return (
    <section className="uf" id="uf" aria-label="User Flows section">
      <div className="uf__container">
        <h2 className="uf__section-title">User Flows</h2>
        
        <p className="uf__description">
          To guide users smoothly through the application, we mapped out clear user flows 
          for both Deaf users and sign language interpreters, highlighting key decision 
          points, onboarding steps, and call connection sequences.
        </p>

        <div className="uf__card">
          <div className="uf__slide-container">
            {/* Displaying active slide image with transition key */}
            <div className="uf__image-wrapper" key={current.id}>
              <img 
                src={current.image} 
                alt={current.altText} 
                className="uf__image"
                loading="lazy"
              />
            </div>
          </div>

          {/* Slider Dots */}
          <div className="uf__dots">
            {slides.map((_, idx) => (
              <button
                key={idx}
                className={`uf__dot ${activeSlide === idx ? 'uf__dot--active' : ''}`}
                onClick={() => setActiveSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default UserFlows;
