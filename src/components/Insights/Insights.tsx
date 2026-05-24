import React from 'react';
import './Insights.css';

interface InsightItem {
  id: number;
  title: string;
  description: string;
}

const Insights: React.FC = () => {
  const insightsData: InsightItem[] = [
    {
      id: 1,
      title: 'There is an Accessibility Gap',
      description:
        'Internet dependency, waiting times, and varying communication abilities. Hence, accessibility should go beyond interpretation and consider different user abilities in real world conditions.',
    },
    {
      id: 2,
      title: 'Sign Language vocabulary differences',
      description:
        "Users exist across a wide spectrum of educational and sign language literacy. Some users have high literacy while others don't. Hence, the ecosystem must remain simple and accessible for the users.",
    },
    {
      id: 3,
      title: 'Users are dependent on the interpreters',
      description:
        "Users are highly dependent on the interpreter's availability. This shows the importance of supporting communication through multiple tools, not just human interpretation.",
    },
    {
      id: 4,
      title: 'Unification Opportunities',
      description:
        'Many users only interact with the main ConnectHear app and are not aware of other services. This highlights the opportunity to create a unified platform where all tools and services are clearly connected and accessible within one ecosystem.',
    },
  ];

  return (
    <section className="insights" id="insights" aria-label="Key Insights section">
      <div className="insights__container">
        <div className="insights__card">
          <h2 className="insights__title">Key Insights</h2>

          <ol className="insights__list">
            {insightsData.map((insight) => (
              <li key={insight.id} className="insights__item">
                <div className="insights__item-header">
                  <h3 className="insights__item-title">
                    <span className="insights__number">{insight.id}.</span> {insight.title}
                  </h3>
                </div>
                <p className="insights__item-text">{insight.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Insights;
