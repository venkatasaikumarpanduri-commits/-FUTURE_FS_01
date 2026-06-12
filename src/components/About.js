import React from 'react';

function About() {
  return (
    <section className="about" id="about">
      <h2 className="section-title">About Me</h2>
      <div className="about-content">
        <div className="about-text">
          <p>Hello! I'm <strong>Sai Kumar Panduri</strong>, a passionate Full Stack Developer Intern. 
          I love building web applications and solving real-world problems through code.</p>
          <p>I am eager to learn new technologies and grow as a developer every single day.</p>
          <div className="about-info">
            <div><span>Name:</span> Sai Kumar Panduri</div>
            <div><span>Role:</span> Full Stack Developer Intern</div>
            <div><span>Email:</span> venkatasaikumarpanduri@gmail.com</div>
            <div><span>Location:</span> India</div>
          </div>
          <a href="#contact" className="btn">Contact Me</a>
        </div>
      </div>
    </section>
  );
}

export default About;