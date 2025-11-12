import React from 'react';
import { Award, Users, BookOpen } from 'lucide-react';
import { achievements } from '../mockData';
import './Achievements.css';

const Achievements = () => {
  const getIcon = (id) => {
    switch(id) {
      case 1:
        return <Users size={24} />;
      case 2:
        return <BookOpen size={24} />;
      case 3:
        return <Award size={24} />;
      default:
        return <Award size={24} />;
    }
  };

  return (
    <section id="achievements" className="section achievements-section">
      <div className="container">
        <div className="section-header fade-in">
          <h2>Achievements & Activities</h2>
          <div className="section-divider"></div>
          <p className="section-description">
            Recognition and contributions beyond development
          </p>
        </div>

        <div className="achievements-grid">
          {achievements.map((achievement, idx) => (
            <div key={achievement.id} className="achievement-card fade-in" style={{ animationDelay: `${idx * 0.15}s` }}>
              <div className="achievement-icon">
                {getIcon(achievement.id)}
              </div>
              <div className="achievement-content">
                <div className="achievement-header">
                  <h3 className="achievement-title">{achievement.title}</h3>
                  <span className="achievement-year">{achievement.year}</span>
                </div>
                <p className="achievement-description">{achievement.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;