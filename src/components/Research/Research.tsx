import React from 'react';
import './Research.css';

const Research: React.FC = () => {
  const researchAims = [
    'The communication barriers Deaf users face in everyday situations',
    'How users currently interact with ConnectHear services in real-life environments',
    'The role interpreters play in enabling communication between Deaf and hearing individuals',
    'Opportunities for improving accessibility, unifying services, and reducing dependency on manual systems',
    'User perceptions regarding AI-based services such as Suno, Bolo, and Sila',
  ];

  return (
    <section className="research" id="research" aria-label="Primary Research section">
      <div className="research__container">
        <div className="research__card">
          <h2 className="research__title">Primary Research</h2>
          
          <p className="research__intro">
            During the research phase for the ConnectHear project, we conducted multiple user-centered
            research activities to better understand the experiences, communication habits, and
            challenges faced by Deaf users and interpreters while using the platform.
          </p>

          <h3 className="research__subheading">Through this process, we aimed to understand;</h3>

          <ul className="research__list">
            {researchAims.map((aim, index) => (
              <li key={index} className="research__item">
                <span className="research__bullet" aria-hidden="true" />
                <span className="research__item-text">{aim}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Research;
