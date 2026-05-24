import React, { useState } from 'react';
import './Journey.css';

interface JourneyStep {
  stage: string;
  situation: string;
  userActions: string;
  emotion: {
    emoji: string;
    value: number; // 0 to 100 for vertical height representation
  };
  thoughts: string;
  touchpoints: string;
  painpoints: string;
  opportunities: string;
  color: string; // Hex color or CSS variable
}

interface JourneyScenario {
  id: number;
  slideNumber: string;
  scenarioTitle: string;
  characterName: string;
  characterBio: string;
  steps: JourneyStep[];
}

const Journey: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState<number>(0);

  const scenarios: JourneyScenario[] = [
    {
      id: 1,
      slideNumber: '27/77',
      scenarioTitle: 'Journey Map:\nScenario # 1',
      characterName: 'Hashir',
      characterBio: 'Hashir, a deaf user of ConnectHear, is unexpectedly stopped by the police during a routine check. Since he cannot easily communicate with the officer, he opens the ConnectHear app to connect with a sign language interpreter.',
      steps: [
        {
          stage: 'Unexpected police check',
          situation: 'Hashir was stopped by the police because he did not have a licence.',
          userActions: 'He tries to communicate but cannot easily explain his situation due to the communication barrier.',
          emotion: { emoji: '😠', value: 20 },
          thoughts: 'How do I explain my situation? They won\'t understand me.',
          touchpoints: 'Police officer interaction',
          painpoints: 'Police may not understand sign language; difficulty explaining quickly',
          opportunities: 'Awareness among authorities about deaf individuals.',
          color: '#f97316', // Orange
        },
        {
          stage: 'Decision to use the app',
          situation: 'Hashir realises he needs help communicating with the police',
          userActions: 'Opens the ConnectHear app and calls to connect with an interpreter.',
          emotion: { emoji: '😰', value: 35 },
          thoughts: 'The situation can get so much worse if I don\'t connect with an interpreter right now',
          touchpoints: 'ConnectHear mobile app',
          painpoints: 'Requires an internet connection to start the call',
          opportunities: 'Updates in the ConnectHear app that allows group video calls',
          color: '#6366f1', // Indigo
        },
        {
          stage: 'Connecting to the interpret',
          situation: 'The interpreter answers the video call.',
          userActions: 'Hashir signs to the interpreter, and the interpreter communicates verbally with the police officer.',
          emotion: { emoji: '😐', value: 50 },
          thoughts: 'Oh thank God',
          touchpoints: 'Video call with interpreter',
          painpoints: 'Video lag or an unstable internet connection can delay communication',
          opportunities: 'Better network optimisation or an app that doesn\'t require high-quality internet',
          color: '#14b8a6', // Teal
        },
        {
          stage: 'Communication with the police',
          situation: 'The interpreter explains Hashir\'s situation to the police officer.',
          userActions: 'Hashir continues signing while the interpreter translates.',
          emotion: { emoji: '😟', value: 40 },
          thoughts: 'This better work out',
          touchpoints: 'Video call with interpreter',
          painpoints: 'Repeating signs if the video lags',
          opportunities: 'Clear video, backup chat options.',
          color: '#3b82f6', // Blue
        },
        {
          stage: 'Police is letting Hashir go',
          situation: 'Police understands the situation through the interpreter',
          userActions: 'Conversation ends, and Hashir goes about his day',
          emotion: { emoji: '😊', value: 85 },
          thoughts: 'Saved from the challan, it would\'ve been impossible without the app',
          touchpoints: 'ConnectHear call ends',
          painpoints: 'Dependency on the internet connection',
          opportunities: '',
          color: '#8b5cf6', // Violet
        },
      ],
    },
    {
      id: 2,
      slideNumber: '28/77',
      scenarioTitle: 'Journey Map:\nScenario # 2',
      characterName: 'Abdul Rahim',
      characterBio: 'Abdul Rahim, a deaf employee, faces a communication barrier in a meeting. He suggests using ConnectHear, and although his manager is initially hesitant about privacy, the interpreter helps them communicate and resolve the issue.',
      steps: [
        {
          stage: 'Communication Issue at Work',
          situation: 'Abdul Rahim is in an office meeting where his manager questions his work performance.',
          userActions: 'He tries to understand the issue but struggles due to the communication barrier.',
          emotion: { emoji: '😩', value: 20 },
          thoughts: 'I need to save my reputation but what did I even do?',
          touchpoints: 'Manager, workplace discussion',
          painpoints: 'There is an additional effort to communicate through writing and basic sign language.',
          opportunities: 'Better workplace awareness about the deaf community.',
          color: '#f97316', // Orange
        },
        {
          stage: 'Suggesting the App',
          situation: 'Abdul Rahim tells his manager about the ConnectHear app to help facilitate communication.',
          userActions: 'Explains how interpreters can help them communicate clearly.',
          emotion: { emoji: '😟', value: 38 },
          thoughts: 'ConnectHear might just save the day',
          touchpoints: 'ConnectHear app introduction',
          painpoints: 'The manager was reluctant to use the app due to confidentiality concerns of private work information.',
          opportunities: 'Educate hearing users about interpreter confidentiality and trust.',
          color: '#eab308', // Yellow/Gold
        },
        {
          stage: 'Convincing the Manager',
          situation: 'Abdul Rahim reassures his manager that interpreters maintain privacy.',
          userActions: 'Explains how the platform works and builds trust.',
          emotion: { emoji: '😐', value: 50 },
          thoughts: 'I hope my manager trusts me on this',
          touchpoints: 'Discussion with the manager',
          painpoints: 'Lack of understanding about how interpretation services work.',
          opportunities: 'Provide clear in-app information about privacy and confidentiality policies.',
          color: '#14b8a6', // Teal
        },
        {
          stage: 'Connecting to Interpreter',
          situation: 'Abdul Rahim makes a call through the ConnectHear app.',
          userActions: 'Starts a video call with the interpreter and begins signing.',
          emotion: { emoji: '🙂', value: 62 },
          thoughts: 'I hope someone picks up the call',
          touchpoints: 'ConnectHear video call',
          painpoints: 'Possible internet or connectivity issues during calls.',
          opportunities: 'Improve connection stability.',
          color: '#3b82f6', // Blue
        },
        {
          stage: 'Facilitated Communication',
          situation: 'The interpreter translates between Abdul Rahim and his manager.',
          userActions: 'Signs to the interpreter while the interpreter explains verbally to the manager.',
          emotion: { emoji: '😊', value: 75 },
          thoughts: 'This problem was not even that big',
          touchpoints: 'Communicating with the interpreter',
          painpoints: 'Only two participants are visible on screen, which limits group communication.',
          opportunities: 'Multi-participant calling (user, interpreter, manager).',
          color: '#6366f1', // Indigo
        },
        {
          stage: 'Overcoming misunderstanding',
          situation: 'The manager understands the issue, and the misunderstanding is resolved.',
          userActions: 'Ends the call and continues to work.',
          emotion: { emoji: '😁', value: 90 },
          thoughts: 'So glad he picked up my call and cleared the misunderstanding.',
          touchpoints: 'ConnectHear call end',
          painpoints: 'Dependence on the internet and power availability.',
          opportunities: 'Add alternative communication support like sign + text interpretation.',
          color: '#8b5cf6', // Violet
        },
      ],
    },
  ];

  const current = scenarios[activeSlide];
  const numSteps = current.steps.length;

  // Generate cubic bezier curve path for emotions
  const getCurvePath = () => {
    const points = current.steps.map((step, idx) => {
      const x = ((idx + 0.5) / numSteps) * 100;
      // Convert emotion value (0-100, where 100 is top) to SVG Y coordinate (0 is top, 100 is bottom)
      // We scale it slightly (e.g. 15% to 85%) so the path doesn't cut off at the cell boundaries
      const y = 90 - (step.emotion.value / 100) * 80;
      return { x, y };
    });

    if (points.length === 0) return '';
    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[i];
      const p1 = points[i + 1];
      // Control points halfway between columns
      const cp1x = p0.x + (p1.x - p0.x) / 2;
      const cp1y = p0.y;
      const cp2x = p0.x + (p1.x - p0.x) / 2;
      const cp2y = p1.y;
      d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p1.x} ${p1.y}`;
    }
    return d;
  };

  return (
    <section className="journey" id="journey" aria-label="User Journeys section">
      <div className="journey__container">
        <h2 className="journey__section-title">User Journey</h2>

        <div className="journey__card">
          {/* Deck Header */}
          <div className="journey__deck-header">
            <span className="journey__deck-category">Insights and Understanding Users</span>
            <div className="journey__deck-line"></div>
            <span className="journey__deck-page">{current.slideNumber}</span>
          </div>

          <div className="journey__main-layout">
            {/* Left Block: Description Panel */}
            <div className="journey__left-panel">
              <h3 className="journey__scenario-title">
                {current.scenarioTitle.split('\n').map((line, idx) => (
                  <React.Fragment key={idx}>
                    {line}
                    <br />
                  </React.Fragment>
                ))}
              </h3>

              <div className="journey__char-box">
                <h4 className="journey__char-name">{current.characterName}</h4>
                <p className="journey__char-bio">{current.characterBio}</p>
              </div>
            </div>

            {/* Right Block: Journey Matrix */}
            <div className="journey__right-matrix" style={{ '--num-cols': numSteps } as React.CSSProperties}>
              
              {/* Row 1: Stage */}
              <div className="journey__matrix-row">
                <div className="journey__row-header">Stage</div>
                {current.steps.map((step, idx) => (
                  <div 
                    key={idx} 
                    className="journey__matrix-cell journey__matrix-cell--stage" 
                    style={{ '--step-color': step.color } as React.CSSProperties}
                  >
                    {step.stage}
                  </div>
                ))}
              </div>

              {/* Row 2: Situation */}
              <div className="journey__matrix-row">
                <div className="journey__row-header">Situation</div>
                {current.steps.map((step, idx) => (
                  <div 
                    key={idx} 
                    className="journey__matrix-cell" 
                    style={{ '--step-color': step.color } as React.CSSProperties}
                  >
                    {step.situation}
                  </div>
                ))}
              </div>

              {/* Row 3: User Actions */}
              <div className="journey__matrix-row">
                <div className="journey__row-header">User Actions</div>
                {current.steps.map((step, idx) => (
                  <div 
                    key={idx} 
                    className="journey__matrix-cell" 
                    style={{ '--step-color': step.color } as React.CSSProperties}
                  >
                    {step.userActions}
                  </div>
                ))}
              </div>

              {/* Row 4: Emotions */}
              <div className="journey__matrix-row journey__matrix-row--emotions">
                <div className="journey__row-header">Emotions</div>
                
                {/* SVG Curve Overlay Container */}
                <div className="journey__emotions-svg-container">
                  <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="journey__emotions-svg">
                    <path 
                      d={getCurvePath()} 
                      fill="none" 
                      stroke="#85D2D2" 
                      strokeWidth="2.5" 
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                </div>

                {current.steps.map((step, idx) => (
                  <div 
                    key={idx} 
                    className="journey__matrix-cell journey__matrix-cell--emotion" 
                    style={{ '--step-color': step.color } as React.CSSProperties}
                  >
                    {/* Emotion Axis Guide Lines */}
                    <div className="journey__emotion-guide-line"></div>
                    <div 
                      className="journey__emotion-emoji-wrapper" 
                      style={{ bottom: `${step.emotion.value}%` }}
                    >
                      <span className="journey__emotion-emoji">{step.emotion.emoji}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Row 5: Thoughts */}
              <div className="journey__matrix-row">
                <div className="journey__row-header">Thoughts</div>
                {current.steps.map((step, idx) => (
                  <div 
                    key={idx} 
                    className="journey__matrix-cell" 
                    style={{ '--step-color': step.color } as React.CSSProperties}
                  >
                    {step.thoughts}
                  </div>
                ))}
              </div>

              {/* Row 6: Touchpoints */}
              <div className="journey__matrix-row">
                <div className="journey__row-header">Touchpoints</div>
                {current.steps.map((step, idx) => (
                  <div 
                    key={idx} 
                    className="journey__matrix-cell" 
                    style={{ '--step-color': step.color } as React.CSSProperties}
                  >
                    {step.touchpoints}
                  </div>
                ))}
              </div>

              {/* Row 7: Painpoints */}
              <div className="journey__matrix-row">
                <div className="journey__row-header">Painpoints</div>
                {current.steps.map((step, idx) => (
                  <div 
                    key={idx} 
                    className="journey__matrix-cell" 
                    style={{ '--step-color': step.color } as React.CSSProperties}
                  >
                    {step.painpoints}
                  </div>
                ))}
              </div>

              {/* Row 8: Opportunities */}
              <div className="journey__matrix-row">
                <div className="journey__row-header">Opportunities</div>
                {current.steps.map((step, idx) => (
                  <div 
                    key={idx} 
                    className="journey__matrix-cell" 
                    style={{ '--step-color': step.color } as React.CSSProperties}
                  >
                    {step.opportunities}
                  </div>
                ))}
              </div>

            </div>
          </div>

          {/* Slider Dots */}
          <div className="journey__dots">
            {scenarios.map((_, idx) => (
              <button
                key={idx}
                className={`journey__dot ${activeSlide === idx ? 'journey__dot--active' : ''}`}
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

export default Journey;
