import React from 'react';
import * as Icons from 'lucide-react';
import { skills } from '../mockData';
import './Skills.css';

const Skills = () => {
  const getIcon = (iconName) => {
    const Icon = Icons[iconName];
    return Icon ? <Icon size={32} /> : <Icons.Code2 size={32} />;
  };

  const categories = [...new Set(skills.map(skill => skill.category))];

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <div className="section-header fade-in">
          <h2>Skills & Technologies</h2>
          <div className="section-divider"></div>
          <p className="section-description">
            Technologies and tools I work with to build robust applications
          </p>
        </div>

        <div className="skills-container">
          {categories.map((category, idx) => (
            <div key={category} className="skill-category fade-in" style={{ animationDelay: `${idx * 0.1}s` }}>
              <h3 className="category-title">{category}</h3>
              <div className="skills-grid">
                {skills
                  .filter(skill => skill.category === category)
                  .map((skill, skillIdx) => (
                    <div key={skillIdx} className="skill-card">
                      <div className="skill-icon">
                        {getIcon(skill.icon)}
                      </div>
                      <span className="skill-name">{skill.name}</span>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;