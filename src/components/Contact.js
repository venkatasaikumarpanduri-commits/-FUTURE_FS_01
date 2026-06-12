import React, { useState } from 'react';

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section className="contact" id="contact">
      <h2 className="section-title">Contact Me</h2>
      {sent ? (
        <p className="success">✅ Message sent! I'll get back to you soon.</p>
      ) : (
        <div className="contact-form">
          <input name="name" placeholder="Your Name" onChange={handle} />
          <input name="email" placeholder="Your Email" onChange={handle} />
          <textarea name="message" placeholder="Your Message" rows="5" onChange={handle}></textarea>
          <button className="btn" onClick={submit}>Send Message</button>
        </div>
      )}
      <div className="contact-info">
        <p>📧 venkatasaikumarpanduri@gmail.com</p>
        <p>📍 India</p>
      </div>
    </section>
  );
}

export default Contact;