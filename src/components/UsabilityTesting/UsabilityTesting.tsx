import React from 'react';
import './UsabilityTesting.css';

const UsabilityTesting: React.FC = () => {
  const insights = [
    'Most users were able to navigate the app easily',
    'Strong preference for SILA AI and ConnectNow',
    'First instinct for most users was ConnectNow or SILA',
    'SmartSpeak is appreciated for emergencies',
    'Human interpreter is still the most trusted feature',
  ];

  return (
    <section className="usability" id="usability" aria-label="Usability Testing section">
      <div className="usability__container">
        <div className="usability__card">
          <h2 className="usability__title">Usability Testing</h2>
          
          <p className="usability__intro">
            To evaluate how accessible and intuitive the improved ConnectHear app experience felt,
            usability testing was conducted with real users on key communication flows and
            interaction systems.
          </p>

          <p className="usability__text">
            Out of a total of 8 participants, 7 of them were deaf users from different ages, academic
            and communication abilities. One connecthear\'s interpreter was also tested. Key flows
            were testing with different scenarios to understand how the user would interact with the
            app in given contexts.
          </p>

          <h3 className="usability__subheading">Key insights from usability testing with users</h3>

          <ul className="usability__list">
            {insights.map((insight, index) => (
              <li key={index} className="usability__item">
                <span className="usability__bullet" aria-hidden="true" />
                <span className="usability__item-text">{insight}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default UsabilityTesting;
