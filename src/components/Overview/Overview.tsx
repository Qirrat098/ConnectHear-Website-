import React from 'react';
import './Overview.css';

const Overview: React.FC = () => {
  return (
    <section className="overview" id="overview" aria-label="Project overview and challenge statement">
      <div className="overview__container">
        <div className="overview__card">
          {/* Section 1: Project Overview */}
          <div className="overview__group">
            <h2 className="overview__title">Project Overview</h2>
            <p className="overview__text">
              Communication barriers remain a significant challenge for many Deaf and hard-of-hearing
              individuals in Pakistan. In public spaces, workplaces, healthcare settings, and
              government interactions, communication often relies on writing, lip-reading, or
              gestures, leading to misunderstandings and frustration.
            </p>
          </div>

          {/* Section 2: How Might We Statement */}
          <div className="overview__group">
            <h2 className="overview__title">How Might We Statement</h2>
            <p className="overview__text">
              How might we design the ConnectHear app to be more accessible and unified so that
              deaf users can communicate seamlessly across different contexts and needs?
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Overview;
