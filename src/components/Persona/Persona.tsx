import React, { useState } from 'react';
import './Persona.css';

interface Demographics {
  gender: string;
  age: number | string;
  role: string;
  occupation: string;
  location: string;
  list: string[];
}

interface PersonaData {
  id: number;
  themeColor: string; // 'purple' or 'orange'
  title: string;
  bio: string;
  demographics: Demographics;
  goals: string[];
  motivations: string[];
  painPoints: string[];
  jobsToBeDone: string;
  needs: string[];
}

const Persona: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState<number>(0);

  const personas: PersonaData[] = [
    {
      id: 2,
      themeColor: 'purple',
      title: 'Persona 2: Deaf user - Moin',
      bio: 'Moin is a Deaf individual who uses ConnectHear to navigate everyday communication situations. He frequently interacts with hearing people in public spaces such as shops, banks, hospitals, or government offices. These interactions often become challenging because most people do not understand sign language. ConnectHear helps him communicate in situations where writing or gestures are not enough.',
      demographics: {
        gender: 'Male',
        age: 27,
        role: 'Deaf Individual',
        occupation: 'Freelance / Self-employed',
        location: 'Karachi, Pakistan',
        list: [
          'Deaf since childhood',
          'Basic education',
          'Smartphone user',
          'Comfortable with video communication',
        ],
      },
      goals: [
        'Communicate easily in everyday situations',
        'Reduce dependence on others for communication',
        'Handle unexpected situations smoothly (for eg being stopped by the police)',
        'Complete daily tasks without communication barriers',
      ],
      motivations: [
        'Independence in daily life',
        'Avoiding misunderstandings in public spaces',
        'Feeling confident while interacting with hearing people',
      ],
      painPoints: [
        'Hearing people not understanding sign language',
        'Difficulty explaining situations quickly',
        'Communication barriers in public spaces',
        'Poor internet connectivity is affecting video calls',
      ],
      jobsToBeDone:
        'When Moin needs to communicate with hearing people in everyday situations, he wants a quick, simple way to connect with an interpreter so he can resolve issues quickly and complete daily tasks independently without confusion or frustration',
      needs: [
        'Clearly differentiated tactile indicators that can be felt easily.',
        'A more dependable, offline method for identifying denominations.',
        'Inclusive design that restores independence and confidence in handling cash.',
        'Awareness and empathy in social interactions where visual impairment is often misunderstood.',
      ],
    },
    {
      id: 3,
      themeColor: 'orange',
      title: 'Persona 3: Deaf User - Saleha',
      bio: 'Saleha is a CODA (Child of Deaf Adults) who works as a professional sign language interpreter at ConnectHear. Her role is to facilitate real time communication between Deaf users and hearing individuals through video interpretation. She often handles calls from different environments such as workplaces, hospitals, and public interactions. Her work requires strong concentration, a clear understanding of sign language variations because she receives international calls as well, and the ability to manage technical challenges during calls.',
      demographics: {
        gender: 'Female',
        age: 25,
        role: 'Deaf Individual',
        occupation: 'Sign Language Interpreter (ConnectHear)',
        location: 'Karachi, Pakistan',
        list: [
          'Deaf since birth',
          'Bachelor\'s degree',
          'Uses a smartphone daily',
          'Comfortable with basic technology',
          'Works full time in a corporate office',
        ],
      },
      goals: [
        'Provide accurate and clear interpretation during calls',
        'Help Deaf users communicate effectively',
        'Ensure conversations flow smoothly between participants',
      ],
      motivations: [
        'Supporting accessibility and inclusion for deaf individuals',
        'Helping resolve communication barriers',
        'Providing reliable interpretation services',
      ],
      painPoints: [
        'Internet connectivity issues interrupting calls',
        'Users using different sign language styles or regional variations',
      ],
      jobsToBeDone:
        'When Saleha receives a call between a Deaf user and a hearing participant, she needs a stable and efficient interpretation system so that she can accurately translate both spoken language and sign language in real time, ensuring that both participants understand each other clearly and the conversation continues smoothly.',
      needs: [
        'Stable internet connection during calls',
        'Clear visibility of users\' signs during video calls',
        'Efficient system for connecting users with interpreters',
      ],
    },
  ];

  const current = personas[activeSlide];

  return (
    <section className="persona" id="persona" aria-label="User Personas section">
      <div className="persona__container">
        <div className="persona__card">
          <h2 className="persona__title">User Persona</h2>

          <div className={`persona__content persona__content--${current.themeColor}`}>
            {/* Left Box: Demographics & Outline Profile */}
            <div className="persona__left">
              <div className="persona__avatar-container">
                {/* Custom Inline SVG Avatar */}
                <svg viewBox="0 0 100 120" className="persona__avatar-svg">
                  <circle cx="50" cy="35" r="20" fill="none" stroke="currentColor" strokeWidth="5" />
                  <path d="M15 95 C15 70, 85 70, 85 95" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
                  <line x1="50" y1="95" x2="50" y2="120" stroke="currentColor" strokeWidth="5" />
                </svg>
              </div>
              <div className="persona__details">
                <p><strong>Gender:</strong> {current.demographics.gender}</p>
                <p><strong>Age:</strong> {current.demographics.age}</p>
                <p><strong>{current.demographics.role}</strong></p>
                <p><strong>Occupation:</strong> {current.demographics.occupation}</p>
                <p><strong>Location:</strong> {current.demographics.location}</p>
                
                <h4 className="persona__demographics-title">Demographics</h4>
                <ul className="persona__demographics-list">
                  {current.demographics.list.map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Box: Bio & Details Grid */}
            <div className="persona__right">
              {/* Bio Box */}
              <div className="persona__bio-box">
                <h3 className="persona__bio-title">{current.title}</h3>
                <p className="persona__bio-text">{current.bio}</p>
              </div>

              {/* Grid Details Box */}
              <div className="persona__grid-box">
                <div className="persona__grid-column">
                  <div className="persona__grid-section">
                    <h4 className="persona__grid-heading">Goals</h4>
                    <ul className="persona__grid-list">
                      {current.goals.map((item, idx) => (
                        <li key={idx}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="persona__grid-section">
                    <h4 className="persona__grid-heading">Motivation</h4>
                    <ul className="persona__grid-list">
                      {current.motivations.map((item, idx) => (
                        <li key={idx}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="persona__grid-column">
                  <div className="persona__grid-section">
                    <h4 className="persona__grid-heading">Pain Points</h4>
                    <ul className="persona__grid-list">
                      {current.painPoints.map((item, idx) => (
                        <li key={idx}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="persona__grid-section">
                    <h4 className="persona__grid-heading">Jobs to be done</h4>
                    <p className="persona__grid-text">{current.jobsToBeDone}</p>
                  </div>
                </div>

                <div className="persona__grid-column">
                  <div className="persona__grid-section">
                    <h4 className="persona__grid-heading">Needs</h4>
                    <ul className="persona__grid-list">
                      {current.needs.map((item, idx) => (
                        <li key={idx}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Slider Dots */}
          <div className="persona__dots">
            {personas.map((_, idx) => (
              <button
                key={idx}
                className={`persona__dot ${activeSlide === idx ? 'persona__dot--active' : ''}`}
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

export default Persona;
