import React from 'react';
import './Reflections.css';

const Reflections: React.FC = () => {
  return (
    <section className="reflections" id="reflections" aria-label="Student UX reflections">
      {/* Dynamic background curves to match the mockup design */}
      <div className="reflections__blob reflections__blob--top-left" />
      <div className="reflections__blob reflections__blob--bottom-left" />

      <div className="reflections__container">
        <h2 className="reflections__title">Reflections</h2>

        <div className="reflections__content">
          {/* Reflection 1: Amna Altaf */}
          <div className="reflections__entry">
            <h3 className="reflections__author">Amna Altaf :</h3>
            <p className="reflections__text">
              Working closely with Deaf users and understanding the way they communicate and navigate daily life
              was a learning experience in itself. Creating solutions that could genuinely address their needs
              required constant observation, research, and understanding throughout the project.
            </p>
            <p className="reflections__text">
              Being my first UX project with a real client, working with ConnectHear also helped me understand how
              UX research and design function professionally on a larger scale. One of my biggest learnings was that
              design has to be culturally and linguistically understandable for the people you are designing for.
              Strong products come from strong UX thinking, where solving real user problems matters more than
              just aesthetics or UI.
            </p>
          </div>

          {/* Reflection 2: Anam Aqeel */}
          <div className="reflections__entry">
            <h3 className="reflections__author">Anam Aqeel :</h3>
            <p className="reflections__text">
              This project helped me realise how much communication design is usually centered around hearing
              users by default. While designing for deaf users, one thing I really focused on was creating something
              that felt native to them instead of making them adapt to systems built for others. It changed the way I
              approached interaction design because I started paying more attention to visual communication,
              flow, clarity, and how small design decisions can affect someone’s comfort while interacting with a
              product. Overall, the process made me more thoughtful as a designer and showed me that good
              design is not just about usability or how it looks, but about making people feel understood within the
              experience itself.
            </p>
          </div>

          {/* Reflection 3: Nimeesha Ayaz */}
          <div className="reflections__entry">
            <h3 className="reflections__author">Nimeesha Ayaz :</h3>
            <p className="reflections__text">
              Working on this project with ConnectHear taught me that design is not about creating the perfect
              solution on the first try, but about continuously learning, revisiting, and improving the experience.
              Even after we had reached a solution, further research and feedback helped us realize that there were
              still many opportunities to make the app more intuitive, inclusive, and user centered. One of the
              biggest learnings for me was understanding the importance of going back to the design, accepting
              gaps, and refining the experience instead of settling once the product feels done. That continuous
              learning curve not only improved the experience for the users, but also changed the way I approach
              design and problem solving.
            </p>
          </div>

          {/* Reflection 4: Dania Azam */}
          <div className="reflections__entry">
            <h3 className="reflections__author">Dania Azam :</h3>
            <p className="reflections__text">
              The ConnectHear project taught me how important empathy and understanding users are in the
              design process. While working on it, I realized that good design is not just about visuals, but about
              creating something meaningful and accessible for people. I learned to trust the process of research,
              experimentation, and iteration, because my ideas evolved a lot from the beginning to the final
              outcome. This project also helped me become more confident in explaining my concepts and making
              thoughtful design decisions, and it made me see design as a way to create real connection and
              impact. My biggest learn was that designing for the people needs to be with the people that you are
              designing for at all times.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reflections;
