import React from 'react';
import './Problems.css';

interface ProblemItem {
  id: number;
  title: string;
  description: string;
}

const Problems: React.FC = () => {
  const problemsData: ProblemItem[] = [
    {
      id: 1,
      title: 'Communication Accessibility Gap',
      description:
        'Current communication systems fail to fully support users in real-world situations. Challenges such as internet dependency, long waiting times, and varying communication abilities make accessibility inconsistent and unreliable.',
    },
    {
      id: 2,
      title: 'Differences in Sign Language Literacy',
      description:
        'Users possess different levels of sign language understanding and educational backgrounds. This creates communication barriers, making it difficult for existing systems to remain equally accessible and easy to use for everyone.',
    },
    {
      id: 3,
      title: 'Over dependence on Human Interpreters',
      description:
        'Many users rely heavily on interpreters for everyday communication. Limited interpreter availability often causes delays and restricts independent communication experiences for users.',
    },
    {
      id: 4,
      title: 'Fragmented Communication Ecosystem',
      description:
        'Users are often only aware of the main platform and remain disconnected from other available services. The lack of integration between tools creates a fragmented experience and makes navigation across services more difficult.',
    },
  ];

  return (
    <section className="problems" id="problems" aria-label="User problems section">
      <div className="problems__container">
        <div className="problems__card">
          <h2 className="problems__title">User problems</h2>

          <ul className="problems__list">
            {problemsData.map((problem) => (
              <li key={problem.id} className="problems__item">
                <div className="problems__item-header">
                  <span className="problems__bullet" aria-hidden="true" />
                  <h3 className="problems__item-title">{problem.title}</h3>
                </div>
                <p className="problems__item-text">{problem.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Problems;
