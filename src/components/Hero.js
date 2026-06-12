import React from 'react';

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h1>Hi, I'm <span>Sai Kumar Panduri</span></h1>
        <h2>Full Stack Developer Intern</h2>
        <p>Passionate about building web applications and solving problems.</p>
        <a href="#contact" className="btn">Hire Me</a>
        <a href="#projects" className="btn outline">View Work</a>
      </div>
    </section>
  );
}

export default Hero;