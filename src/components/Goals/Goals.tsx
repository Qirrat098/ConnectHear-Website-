import React from 'react';
import './Goals.css';

interface GoalItem {
  id: number;
  title: string;
  icon: React.ReactNode;
}

const Goals: React.FC = () => {
  const goalsData: GoalItem[] = [
    {
      id: 1,
      title: 'Unified Communication Experience',
      icon: (
        <svg
          viewBox="0 0 24 24"
          width="36"
          height="36"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <path d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98" />
        </svg>
      ),
    },
    {
      id: 2,
      title: 'Context Based Communication',
      icon: (
        <svg
          viewBox="0 0 24 24"
          width="36"
          height="36"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Left profile facing center */}
          <path d="M3 20c0-2.5 1.5-4 4-4h1v4H3z" />
          <circle cx="7.5" cy="10.5" r="2.5" />
          {/* Right profile facing center */}
          <path d="M21 20c0-2.5-1.5-4-4-4h-1v4h5z" />
          <circle cx="16.5" cy="10.5" r="2.5" />
          {/* Chat waves between profiles */}
          <path d="M11 9.5a1.5 1.5 0 0 1 2 0" />
          <path d="M10 12a3.5 3.5 0 0 1 4 0" />
        </svg>
      ),
    },
    {
      id: 3,
      title: 'Fast and Independent Interaction',
      icon: (
        <svg
          viewBox="0 0 24 24"
          width="36"
          height="36"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      ),
    },
    {
      id: 4,
      title: 'Accessibility',
      icon: (
        <svg
          viewBox="0 0 24 24"
          width="36"
          height="36"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="5" r="2.5" />
          <path d="M12 7.5v8.5M8 10h8M9.5 20.5l2.5-4.5 2.5 4.5" />
        </svg>
      ),
    },
    {
      id: 5,
      title: 'Multiple Communication Methods',
      icon: (
        <svg
          viewBox="0 0 24 24"
          width="36"
          height="36"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M14 19c0-2 1.5-3.5 3.5-3.5h.5v4h-4z" />
          <circle cx="17.5" cy="11.5" r="2" />
          <path d="M21 15a3 3 0 0 0-3-3h-4a3 3 0 0 0-3 3v2a3 3 0 0 0 3 3h4a3 3 0 0 0 3-3v-2z" />
          <path d="M6 15H2v-1.5A3.5 3.5 0 0 1 5.5 10h2A3.5 3.5 0 0 1 11 13.5V15H6z" />
          <circle cx="6.5" cy="5.5" r="2.5" />
        </svg>
      ),
    },
  ];

  return (
    <section className="goals" id="goals" aria-label="Project Goals section">
      <div className="goals__container">
        <div className="goals__card">
          <h2 className="goals__title">Project Goals</h2>
          
          <div className="goals__grid">
            {goalsData.map((goal) => (
              <div key={goal.id} className="goals__item">
                <div className="goals__icon-wrapper">
                  {goal.icon}
                </div>
                <h3 className="goals__item-title">{goal.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Goals;
