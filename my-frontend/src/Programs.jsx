import { useState } from 'react';
import { programsData } from './programsData';
import './Programs.css';

const Programs = () => {
  const [language, setLanguage] = useState('both'); // 'telugu', 'english', 'both'

  return (
    <section className="programs-section" id="about">
      <div className="programs-container">
        <div className="programs-header">
          <div className="programs-title-wrapper">
            <h2 className="section-title telugu-title">
              <span className="telugu-line-1">జ్యోతుల నెహ్రూ ఫౌండేషన్</span>
              <span className="telugu-line-2">ద్వారా సేవా మరియు అభివృద్ధి కార్యక్రమాలు</span>
            </h2>
            <h3 className="section-subtitle">
              Service and Development Programs
            </h3>
          </div>
          
          <div className="language-toggle">
            <button 
              className={`toggle-btn ${language === 'telugu' ? 'active' : ''}`}
              onClick={() => setLanguage('telugu')}
            >
              తెలుగు
            </button>
            <button 
              className={`toggle-btn ${language === 'english' ? 'active' : ''}`}
              onClick={() => setLanguage('english')}
            >
              English
            </button>
            <button 
              className={`toggle-btn ${language === 'both' ? 'active' : ''}`}
              onClick={() => setLanguage('both')}
            >
              Both / రెండు
            </button>
          </div>
        </div>

        <div className="programs-grid">
          {programsData.map((program) => (
            <div className="program-card" key={program.id}>
              <div className="program-icon">{program.icon}</div>
              <div className="program-content">
                <div className="program-number">{program.id}</div>
                {(language === 'both' || language === 'telugu') && (
                  <p className="program-text-telugu">{program.telugu}</p>
                )}
                {(language === 'both' || language === 'english') && (
                  <p className="program-text-english">{program.english}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Programs;
