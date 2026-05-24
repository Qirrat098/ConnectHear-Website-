import React from 'react';
import './FinalIterations.css';
import m1 from '../../assets/M1.svg';
import m2 from '../../assets/M2.svg';
import m3 from '../../assets/M3.svg';
import m11 from '../../assets/M11.svg';
import m22 from '../../assets/M22.svg';
import s1 from '../../assets/S1.svg';
import s2 from '../../assets/S2.svg';
import q1 from '../../assets/q1.svg';
import q2 from '../../assets/q2.svg';

const FinalIterations: React.FC = () => {
  return (
    <section className="iterations" id="iterations" aria-label="Final Iterations section">
      <div className="iterations__container">
        <h2 className="iterations__section-title">Final Iterations</h2>

        <div className="iterations__card">
          {/* First Iteration: Onboarding Optimization */}
          <div className="iterations__flow-wrapper">
            
            {/* Left Column: Onboarding Input Screens */}
            <div className="iterations__left-group">
              <div className="iterations__phone-wrapper">
                <img 
                  src={m1} 
                  alt="Profile Set up - Profession Selection" 
                  className="iterations__phone-img" 
                  loading="lazy"
                />
              </div>
              <div className="iterations__phone-wrapper">
                <img 
                  src={m2} 
                  alt="Profile Set up - Usage Purpose" 
                  className="iterations__phone-img" 
                  loading="lazy"
                />
              </div>
            </div>

            {/* Middle Column: Contextual Flexibility Transition Arrow */}
            <div className="iterations__transition-group">
              <span className="iterations__transition-title">Increase Contextual Flexibility</span>
              
              <div className="iterations__arrow-container">
                <svg viewBox="0 0 100 20" className="iterations__arrow-svg">
                  <circle cx="6" cy="10" r="3.5" fill="#de8924" />
                  <line x1="10" y1="10" x2="94" y2="10" stroke="#de8924" strokeWidth="1.5" />
                  <path d="M 88 5 L 94 10 L 88 15" fill="none" stroke="#de8924" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              <span className="iterations__transition-desc">Reduce steps & Time for onboarding</span>
            </div>

            {/* Right Column: Optimized Final Screen */}
            <div className="iterations__right-group">
              <div className="iterations__phone-wrapper">
                <img 
                  src={m3} 
                  alt="Profile Set up - Consolidated Language & Vocabulary Selection" 
                  className="iterations__phone-img" 
                  loading="lazy"
                />
              </div>
            </div>

          </div>

          {/* Divider separating the iterations */}
          <hr className="iterations__divider" />

          {/* Second Iteration: Homescreen Feature Discoverability */}
          <div className="iterations__flow-wrapper">
            
            {/* Left Column: Old Homescreen Design */}
            <div className="iterations__left-group">
              <div className="iterations__phone-wrapper">
                <img 
                  src={m11} 
                  alt="Old Homescreen - Hidden Menu Categories" 
                  className="iterations__phone-img" 
                  loading="lazy"
                />
              </div>
            </div>

            {/* Middle Column: Homescreen Unification Transition Arrow */}
            <div className="iterations__transition-group">
              <span className="iterations__transition-title">Improving feature discoverability on homescreen, reduce steps & unify</span>
              
              <div className="iterations__arrow-container">
                <svg viewBox="0 0 100 20" className="iterations__arrow-svg">
                  <circle cx="6" cy="10" r="3.5" fill="#de8924" />
                  <line x1="10" y1="10" x2="94" y2="10" stroke="#de8924" strokeWidth="1.5" />
                  <path d="M 88 5 L 94 10 L 88 15" fill="none" stroke="#de8924" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              <span className="iterations__transition-desc">Users can simply click on the card for their needed tool, more visibility. no extra menu steps</span>
            </div>

            {/* Right Column: Unified Homescreen Design */}
            <div className="iterations__right-group">
              <div className="iterations__phone-wrapper">
                <img 
                  src={m22} 
                  alt="New Homescreen - Flat and Unified Layout" 
                  className="iterations__phone-img" 
                  loading="lazy"
                />
              </div>
            </div>

          </div>

          {/* Divider separating the iterations */}
          <hr className="iterations__divider" />

          {/* Third Iteration: SmartSpeak Cognitive Load & Accessibility */}
          <div className="iterations__flow-wrapper">
            
            {/* Left Column: Old SmartSpeak Design */}
            <div className="iterations__left-group">
              <div className="iterations__phone-wrapper">
                <img 
                  src={s1} 
                  alt="Old SmartSpeak - List view with text categories" 
                  className="iterations__phone-img" 
                  loading="lazy"
                />
              </div>
            </div>

            {/* Middle Column: SmartSpeak Transition Arrow */}
            <div className="iterations__transition-group">
              <span className="iterations__transition-title">Reducing Cognitive Load & improving accessibility</span>
              
              <div className="iterations__arrow-container">
                <svg viewBox="0 0 100 20" className="iterations__arrow-svg">
                  <circle cx="6" cy="10" r="3.5" fill="#de8924" />
                  <line x1="10" y1="10" x2="94" y2="10" stroke="#de8924" strokeWidth="1.5" />
                  <path d="M 88 5 L 94 10 L 88 15" fill="none" stroke="#de8924" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              <span className="iterations__transition-desc">Users can simply click on the card for their needed tool, more visibility. no extra menu steps</span>
            </div>

            {/* Right Column: New SmartSpeak Design with Cards */}
            <div className="iterations__right-group">
              <div className="iterations__phone-wrapper">
                <img 
                  src={s2} 
                  alt="New SmartSpeak - Accessible cards layout with icons" 
                  className="iterations__phone-img" 
                  loading="lazy"
                />
              </div>
            </div>

          </div>

          {/* Divider separating the iterations */}
          <hr className="iterations__divider" />

          {/* Fourth Iteration: Interpreter Awareness */}
          <div className="iterations__flow-wrapper">
            
            {/* Left Column: Old Call Screen */}
            <div className="iterations__left-group">
              <div className="iterations__phone-wrapper">
                <img 
                  src={q1} 
                  alt="Old Incoming Call Screen - Only name visible" 
                  className="iterations__phone-img" 
                  loading="lazy"
                />
              </div>
            </div>

            {/* Middle Column: Interpreter Awareness Transition Arrow */}
            <div className="iterations__transition-group">
              <span className="iterations__transition-title">Interpreter Awareness</span>
              
              <div className="iterations__arrow-container">
                <svg viewBox="0 0 100 20" className="iterations__arrow-svg">
                  <circle cx="6" cy="10" r="3.5" fill="#de8924" />
                  <line x1="10" y1="10" x2="94" y2="10" stroke="#de8924" strokeWidth="1.5" />
                  <path d="M 88 5 L 94 10 L 88 15" fill="none" stroke="#de8924" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              <span className="iterations__transition-desc">Users (interpreters) can see the purpose of the call, the user name, and the language</span>
            </div>

            {/* Right Column: New Call Screen */}
            <div className="iterations__right-group">
              <div className="iterations__phone-wrapper">
                <img 
                  src={q2} 
                  alt="New Incoming Call Screen - Enhanced context visible" 
                  className="iterations__phone-img" 
                  loading="lazy"
                />
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalIterations;
