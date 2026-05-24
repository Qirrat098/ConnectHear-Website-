import React from 'react';
import './Solutions.css';
import profileSetupLanguage from '../../assets/Profile Setup Language.jpg';
import profileSetupUsers from '../../assets/Profile Setup for users.jpg';
import emailInvite from '../../assets/Email Invite.jpg';
import phoneInvite from '../../assets/Phone Invite.jpg';
import connectingCall from '../../assets/Connecting Call.png';
import successfulCall from '../../assets/Successful Call.jpg';
import speakAloud from '../../assets/Speak aloud.jpg';
import smartSpeakWordbank from '../../assets/SmartSpeak screen wordbank.jpg';
import silaMainScreen from '../../assets/Sila Main Screen.jpg';
import silaVideo from '../../assets/SILA Formal Intro.mp4';
import homescreen from '../../assets/Homescreen.jpg';

const Solutions: React.FC = () => {
  return (
    <section className="solutions" id="solutions" aria-label="Possible solutions section">
      <div className="solutions__container">
        <h2 className="solutions__main-title">Possible Solutions</h2>

        {/* Row 1: Profile Setup */}
        <div className="solutions__row">
          <div className="solutions__image-container solutions__image-container--double">
            <img
              src={profileSetupUsers}
              alt="Profile Setup for users screen mockup"
              className="solutions__mockup-half"
            />
            <img
              src={profileSetupLanguage}
              alt="Profile Setup Language screen mockup"
              className="solutions__mockup-half"
            />
          </div>
          <div className="solutions__card">
            <h3 className="solutions__card-title">
              Customized Profile setup for Preferences
            </h3>
            <p className="solutions__card-desc">
              Users can set their preferred interpreter language and sign language vocabulary to
              get matched with suitable interpreters.
            </p>
          </div>
        </div>

        {/* Row 2: Group Call Feature */}
        <div className="solutions__row solutions__row--reverse">
          <div className="solutions__image-container solutions__image-container--double">
            <img
              src={emailInvite}
              alt="Email Invite screen mockup"
              className="solutions__mockup-half"
            />
            <img
              src={phoneInvite}
              alt="Phone Invite screen mockup"
              className="solutions__mockup-half"
            />
          </div>
          <div className="solutions__card">
            <h3 className="solutions__card-title">Group Call Feature</h3>
            <p className="solutions__card-desc">
              The user can connect/add more than 1 participant in their video call, which will make
              the communication quicker, more accurate, and time-effective.
            </p>
          </div>
        </div>

        {/* Row 3: Live Captions during Video Calls */}
        <div className="solutions__row">
          <div className="solutions__image-container solutions__image-container--double">
            <img
              src={connectingCall}
              alt="Connecting call screen mockup"
              className="solutions__mockup-half"
            />
            <img
              src={successfulCall}
              alt="Successful call screen mockup with captions"
              className="solutions__mockup-half"
            />
          </div>
          <div className="solutions__card">
            <h3 className="solutions__card-title">Live Captions during Video Calls</h3>
            <p className="solutions__card-desc">
              Users can view live captions during video calls, helping them continue communication
              even during video lag.
            </p>
          </div>
        </div>

        {/* Row 4: SmartSpeak and Sign Language Keyboard */}
        <div className="solutions__row solutions__row--reverse">
          <div className="solutions__image-container solutions__image-container--double">
            <img
              src={speakAloud}
              alt="Speak aloud screen mockup showing quick phrase cards"
              className="solutions__mockup-half"
            />
            <img
              src={smartSpeakWordbank}
              alt="SmartSpeak screen wordbank mockup with sign language keyboard"
              className="solutions__mockup-half"
            />
          </div>
          <div className="solutions__card">
            <h3 className="solutions__card-title">SmartSpeak and Sign Language Keyboard</h3>
            <p className="solutions__card-desc">
              SmartSpeak and the Sign Language Keyboard are offline tools with built-in phrases
              and words. Users can tap phrase cards or type custom text, which is then converted
              into audio for hearing users.
            </p>
          </div>
        </div>

        {/* Row 5: Unifying SILA in the App Homescreen */}
        <div className="solutions__row">
          <div className="solutions__image-container solutions__image-container--double">
            <img
              src={silaMainScreen}
              alt="Sila main screen mockup"
              className="solutions__mockup-half"
            />
            {/* Sila Connected Phone Mockup with Embedded Video and Overlay UI */}
            <div className="solutions__mockup-half solutions__mockup-phone-wrapper">
              <video
                src={silaVideo}
                autoPlay
                loop
                muted
                playsInline
                className="solutions__phone-video"
                title="Sila Formal Intro avatar demonstration"
              />
              <div className="solutions__phone-overlay">
                <div className="solutions__phone-topbar">
                  <span className="solutions__phone-back">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M15 19l-7-7 7-7" />
                    </svg>
                  </span>
                  <span className="solutions__phone-title">Sila</span>
                  <span className="solutions__phone-close">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                  </span>
                </div>
                <div className="solutions__phone-selfview">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#94a3b8" strokeWidth="2.5">
                    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                    <circle cx="12" cy="13" r="4" />
                  </svg>
                </div>
                <div className="solutions__phone-captions">
                  <p>Hi, I am Sila. How can I help you?</p>
                </div>
                <div className="solutions__phone-controls">
                  <button className="solutions__phone-btn-hangup" aria-label="End call">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="#ffffff">
                      <path d="M21 16.5c0 .38-.21.71-.53.88l-4.5 2.25c-.27.13-.59.13-.85-.01l-2.75-1.37a1 1 0 0 1-.55-.89V14.5c0-.55-.45-1-1-1h-2c-.55 0-1 .45-1 1v2.86c0 .36-.2.69-.55.89l-2.75 1.37c-.26.13-.58.13-.85.01l-4.5-2.25A1.003 1.003 0 0 1 3 16.5c0-7.46 6.04-13.5 13.5-13.5s13.5 6.04 13.5 13.5z" transform="rotate(135 12 12)" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="solutions__card">
            <h3 className="solutions__card-title">Unifying SILA in the App Homescreen</h3>
            <p className="solutions__card-desc">
              The user can connect with SILA on the app for quick communication without waiting or
              calling a human interpreter.
            </p>
          </div>
        </div>

        {/* Row 6: Unifying Suno and Bolo in the App */}
        <div className="solutions__row solutions__row--reverse solutions__row--single-mockup">
          <div className="solutions__image-container">
            <img
              src={homescreen}
              alt="Homescreen showing integration of Suno and Bolo services"
              className="solutions__mockup-single-phone"
            />
          </div>
          <div className="solutions__cards-column">
            <div className="solutions__card">
              <h3 className="solutions__card-title">Unifying Suno in the App</h3>
              <p className="solutions__card-desc">
                The user can generate disaster warning and prevention videos in sign language by
                giving it accurate input.
              </p>
            </div>
            <div className="solutions__card">
              <h3 className="solutions__card-title">Unifying Bolo in the App</h3>
              <p className="solutions__card-desc">
                The user can learn sign language on the app.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solutions;
