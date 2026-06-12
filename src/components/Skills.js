import React from 'react';

const skills = [
  { name: 'C Programming', level: 75 },
  { name: 'Python', level: 80 },
  { name: 'GitHub', level: 70 },
  { name: 'Problem Solving', level: 85 },
  { name: 'Communication', level: 90 },
];

function Skills() {
  return (
    <section className="skills" id="skills">
      <h2 className="section-title">My Skills</h2>
      <div className="skills-grid">
        {skills.map((skill, i) => (
          <div className="skill-card" key={i}>
            <div className="skill-name">{skill.name}</div>
            <div className="skill-bar">
              <div className="skill-fill" style={{ width: `${skill.level}%` }}>
                {skill.level}%
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;