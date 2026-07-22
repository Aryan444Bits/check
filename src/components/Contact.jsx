import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Github, Linkedin, Award } from 'lucide-react';
import { resumeData } from '../data/resumeData';
import '../styles/Contact.css';

const Contact = () => {
  const { email, phone, location } = resumeData.personalInfo;
  
  // Form State
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validateForm = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Email is invalid";
    }
    
    if (!formData.subject.trim()) tempErrors.subject = "Subject is required";
    if (!formData.message.trim()) {
      tempErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      tempErrors.message = "Message must be at least 10 characters";
    }
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // Clear error for that field
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Reset success state after 5 seconds
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>

        <div className="contact-grid">
          
          {/* Left Column: Direct Contacts */}
          <motion.div 
            className="contact-info-block"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <h3>Let's Collaborate</h3>
            <p className="contact-info-subtitle">
              Have an exciting project, internship opportunity, or algorithmic challenge? Drop me a line!
            </p>

            <div className="contacts-list">
              <div className="contact-item-card glass-card">
                <div className="contact-item-icon">
                  <Mail size={20} />
                </div>
                <div className="contact-item-info">
                  <span className="contact-label">Email</span>
                  <a href={`mailto:${email}`} className="contact-link">{email}</a>
                </div>
              </div>

              <div className="contact-item-card glass-card">
                <div className="contact-item-icon">
                  <Phone size={20} />
                </div>
                <div className="contact-item-info">
                  <span className="contact-label">Phone</span>
                  <a href={`tel:${phone.replace(/-/g, '')}`} className="contact-link">{phone}</a>
                </div>
              </div>

              <div className="contact-item-card glass-card">
                <div className="contact-item-icon">
                  <MapPin size={20} />
                </div>
                <div className="contact-item-info">
                  <span className="contact-label">Location</span>
                  <span className="contact-text-val">{location}</span>
                </div>
              </div>
            </div>

            {/* Socials Shortcut */}
            <div className="contact-socials-block">
              <h4>Find me online</h4>
              <div className="contact-social-pills">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="contact-social-pill">
                  <Github size={16} /> GitHub
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="contact-social-pill">
                  <Linkedin size={16} /> LinkedIn
                </a>
                <a href="https://hackerrank.com" target="_blank" rel="noopener noreferrer" className="contact-social-pill">
                  <Award size={16} /> HackerRank
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div 
            className="contact-form-block glass-card"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <AnimatePresence mode="wait">
              {!submitSuccess ? (
                <motion.form 
                  key="contact-form"
                  onSubmit={handleSubmit}
                  className="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="form-row">
                    <div className="input-group">
                      <label htmlFor="name">Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className={errors.name ? 'error' : ''}
                        placeholder="Your Name"
                      />
                      {errors.name && <span className="input-error-msg"><AlertCircle size={10} /> {errors.name}</span>}
                    </div>

                    <div className="input-group">
                      <label htmlFor="email">Email</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={errors.email ? 'error' : ''}
                        placeholder="your.email@example.com"
                      />
                      {errors.email && <span className="input-error-msg"><AlertCircle size={10} /> {errors.email}</span>}
                    </div>
                  </div>

                  <div className="input-group">
                    <label htmlFor="subject">Subject</label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className={errors.subject ? 'error' : ''}
                      placeholder="Project Discussion / Internship Offer"
                    />
                    {errors.subject && <span className="input-error-msg"><AlertCircle size={10} /> {errors.subject}</span>}
                  </div>

                  <div className="input-group">
                    <label htmlFor="message">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      rows="5"
                      value={formData.message}
                      onChange={handleInputChange}
                      className={errors.message ? 'error' : ''}
                      placeholder="Hi Saurabh, I would like to discuss..."
                    />
                    {errors.message && <span className="input-error-msg"><AlertCircle size={10} /> {errors.message}</span>}
                  </div>

                  <button 
                    type="submit" 
                    className="btn btn-primary form-submit-btn" 
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <span>Sending...</span>
                    ) : (
                      <>
                        Send Message
                        <Send size={16} />
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="success-message"
                  className="success-state"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ type: 'spring', damping: 15 }}
                >
                  <CheckCircle size={56} className="success-icon" />
                  <h3>Message Sent!</h3>
                  <p>Thank you for reaching out. I'll get back to you as soon as possible.</p>
                  <button 
                    onClick={() => setSubmitSuccess(false)}
                    className="btn btn-secondary success-reset-btn"
                  >
                    Send another message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
