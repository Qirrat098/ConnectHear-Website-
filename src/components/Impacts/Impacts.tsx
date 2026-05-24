import React from 'react';
import './Impacts.css';

const Impacts: React.FC = () => {
  return (
    <section className="impacts" id="impacts" aria-label="Project Impacts section">
      <div className="impacts__container">
        <div className="impacts__card">
          <h2 className="impacts__title">Impacts</h2>
          <p className="impacts__text">
            The project focused on improving how accessibility functions within the ConnectHear
            app through unified interaction systems, clearer communication flows, and more
            seamless usability. It reinforced the importance of creating digital experiences that
            support real communication needs instead of forcing users to adapt around system
            limitations.
          </p>
          <ul className="impacts__list">
            <li className="impacts__list-item">Unified app experience</li>
            <li className="impacts__list-item">Reduced communication friction</li>
            <li className="impacts__list-item">Accessible interaction design</li>
            <li className="impacts__list-item">Improved usability</li>
            <li className="impacts__list-item">Inclusive communication systems</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Impacts;
