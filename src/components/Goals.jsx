import React from 'react';
import './Goals.css';

const Goals = () => {
  const goals = [
    {
      text: "Visit all 7 continents (4 down, 3 to go!)",
      icon: "🌍",
      progress: 57
    },
    {
      text: "Try authentic local cuisine in at least 20 different countries",
      icon: "🍜",
      progress: 45
    },
    {
      text: "Learn basic phrases in 5 different languages",
      icon: "🗣️",
      progress: 60
    },
    {
      text: "Document my travels through photography and journaling",
      icon: "📸",
      progress: 80
    },
    {
      text: "Travel sustainably and respect local cultures and environments",
      icon: "♻️",
      progress: 75
    }
  ];

  return (
    <section className="goals">
      <div className="goals-container">
        <h2 className="goals-title">My Travel Goals & Adventures</h2>
        <p className="goals-subtitle">Tracking my journey around the world, one goal at a time</p>
        
        <div className="goals-grid">
          {goals.map((goal, index) => (
            <div key={index} className="goal-card">
              <div className="goal-icon">{goal.icon}</div>
              <div className="goal-content">
                <h3 className="goal-text">{goal.text}</h3>
                <div className="progress-container">
                  <div className="progress-bar">
                    <div 
                      className="progress-fill" 
                      style={{ width: `${goal.progress}%` }}
                    ></div>
                  </div>
                  <span className="progress-text">{goal.progress}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Goals;