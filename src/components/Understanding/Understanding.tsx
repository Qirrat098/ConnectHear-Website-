import React from 'react';
import './Understanding.css';

const Understanding: React.FC = () => {
  return (
    <section className="understanding" id="understanding" aria-label="Understanding the problem">
      <div className="understanding__container">
        <div className="understanding__card">
          <h2 className="understanding__title">Understanding the Problem</h2>
          <p className="understanding__text">
            The existing ConnectHear app provides important accessibility services for Deaf users,
            but the experience still contains usability, accessibility, and unification gaps across
            communication flows and interaction systems.
          </p>
          <p className="understanding__text">
            Problems such as fragmented user journeys, inconsistent interface patterns,
            communication disruption during calls, interpreter integration issues, and accessibility
            limitations affect how smoothly users navigate and communicate within the app.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Understanding;
