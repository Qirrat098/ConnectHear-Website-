import React, { useState } from 'react';
import './Storyboard.css';
import dp1 from '../../assets/DP1 (1).png';
import dp2 from '../../assets/DP1 (2).png';
import dp3 from '../../assets/DP1 (3).png';

interface StoryboardSlide {
  id: number;
  scenarioTitle: string;
  image: string;
  altText: string;
}

const Storyboard: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState<number>(0);

  const slides: StoryboardSlide[] = [
    {
      id: 1,
      scenarioTitle: 'Scenario 1: Hashir (Unexpected Police Check)',
      image: dp1,
      altText: 'Storyboard Scenario 1: Hashir stopped by the police, connecting to ConnectHear interpreter to resolve communication gap.',
    },
    {
      id: 2,
      scenarioTitle: 'Scenario 2: Abdul Rahim (Workplace Performance Review)',
      image: dp2,
      altText: 'Storyboard Scenario 2: Abdul Rahim facing a performance review meeting, using ConnectHear app to facilitate communication with his manager.',
    },
    {
      id: 3,
      scenarioTitle: 'Scenario 3: Sara (Doctor Appointment at Aga Khan)',
      image: dp3,
      altText: 'Storyboard Scenario 3: Sara communicating with Dr. Maheen using Sila AI interpreter for her acne issue.',
    },
  ];

  const current = slides[activeSlide];

  return (
    <section className="storyboard" id="storyboard" aria-label="Storyboard section">
      <div className="storyboard__container">
        <h2 className="storyboard__section-title">Storyboard</h2>

        <div className="storyboard__card">
          <div className="storyboard__slide-container">
            {/* Displaying active slide image with transition */}
            <div className="storyboard__image-wrapper" key={current.id}>
              <img 
                src={current.image} 
                alt={current.altText} 
                className="storyboard__image"
                loading="lazy"
              />
            </div>
          </div>

          {/* Slider Dots */}
          <div className="storyboard__dots">
            {slides.map((_, idx) => (
              <button
                key={idx}
                className={`storyboard__dot ${activeSlide === idx ? 'storyboard__dot--active' : ''}`}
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

export default Storyboard;
