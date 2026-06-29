import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiSend, FiMail, FiPhone, FiMapPin, FiCheckCircle } from 'react-icons/fi';
import emailjs from '@emailjs/browser';
import { resumeData } from '../../data/resumeData';
import Magnetic from '../Common/Magnetic';
import './Contact.css';

export default function Contact() {
  const { email, phone } = resumeData.personalInfo;
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState(null); // 'success' | 'error' | null
  const [statusMsg, setStatusMsg] = useState('');
  const [shakeTrigger, setShakeTrigger] = useState(0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) {
      // Trigger validation error shake
      setShakeTrigger(prev => prev + 1);
      return;
    }

    setIsSending(true);
    setStatus(null);

    // Read keys from Vite environment variables (fallback to simulation)
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (serviceId && templateId && publicKey) {
      emailjs.send(serviceId, templateId, formData, publicKey)
        .then(() => {
          setIsSending(false);
          setStatus('success');
          setStatusMsg('Your message was delivered successfully! I will reach out soon.');
          setFormData({ name: '', email: '', subject: '', message: '' });
        })
        .catch((err) => {
          console.error('EmailJS error:', err);
          setIsSending(false);
          setStatus('error');
          setStatusMsg('Failed to send message. Please email me directly.');
          setShakeTrigger(prev => prev + 1);
        });
    } else {
      // Simulation mode
      setTimeout(() => {
        setIsSending(false);
        setStatus('success');
        setStatusMsg('Simulation: Message submitted successfully! (Environment variables VITE_EMAILJS_* not configured yet).');
        console.log('Submitted Contact Form Data (Simulation):', formData);
        setFormData({ name: '', email: '', subject: '', message: '' });
      }, 1500);
    }
  };

  return (
    <section id="contact" className="contact-section">
      {/* Left Column: Info panels */}
      <div className="contact-info-panel">
        <div className="section-title-container">
          <span className="section-num">07 // CORRESPONDENCE</span>
          <h2 className="section-title">Get In Touch</h2>
        </div>

        <p className="contact-info-desc">
          I am currently open to internship, research, and junior engineering opportunities in Digital IC Design, RTL design, ASIC physical flow, and Embedded hardware. Feel free to reach out via the form or contact me directly.
        </p>

        <div className="contact-details-cards">
          <div className="info-item-card glass-panel">
            <div className="info-item-icon"><FiMail /></div>
            <div className="info-item-text">
              <span className="info-item-label">Direct Email</span>
              <a href={`mailto:${email}`} className="info-item-val">{email}</a>
            </div>
          </div>

          <div className="info-item-card glass-panel">
            <div className="info-item-icon"><FiPhone /></div>
            <div className="info-item-text">
              <span className="info-item-label">Direct Phone</span>
              <a href={`tel:${phone}`} className="info-item-val">{phone}</a>
            </div>
          </div>

          <div className="info-item-card glass-panel">
            <div className="info-item-icon"><FiMapPin /></div>
            <div className="info-item-text">
              <span className="info-item-label">Current Base</span>
              <span className="info-item-val" style={{ pointerEvents: 'none' }}>India</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Contact form */}
      <motion.form 
        key={shakeTrigger}
        animate={shakeTrigger ? { x: [0, -10, 10, -10, 10, -5, 5, 0] } : {}}
        transition={{ duration: 0.4 }}
        className="contact-form-card glass-panel"
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
      >
        {/* Name Floating Group */}
        <div className="form-group floating-group">
          <input 
            type="text" 
            id="name"
            name="name" 
            value={formData.name}
            onChange={handleChange}
            placeholder=" "
            className={`form-input ${errors.name ? 'invalid' : ''}`}
          />
          <label className="form-label" htmlFor="name">Full Name</label>
          {errors.name && <span className="error-text">{errors.name}</span>}
        </div>

        {/* Email Floating Group */}
        <div className="form-group floating-group">
          <input 
            type="email" 
            id="email"
            name="email" 
            value={formData.email}
            onChange={handleChange}
            placeholder=" "
            className={`form-input ${errors.email ? 'invalid' : ''}`}
          />
          <label className="form-label" htmlFor="email">Email Address</label>
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>

        {/* Subject Floating Group */}
        <div className="form-group floating-group">
          <input 
            type="text" 
            id="subject"
            name="subject" 
            value={formData.subject}
            onChange={handleChange}
            placeholder=" "
            className={`form-input ${errors.subject ? 'invalid' : ''}`}
          />
          <label className="form-label" htmlFor="subject">Subject</label>
          {errors.subject && <span className="error-text">{errors.subject}</span>}
        </div>

        {/* Message Floating Group */}
        <div className="form-group floating-group">
          <textarea 
            id="message"
            name="message" 
            value={formData.message}
            onChange={handleChange}
            placeholder=" "
            className={`form-textarea ${errors.message ? 'invalid' : ''}`}
          />
          <label className="form-label" htmlFor="message">Detailed Message</label>
          {errors.message && <span className="error-text">{errors.message}</span>}
        </div>

        <Magnetic strength={0.15}>
          <button 
            type="submit" 
            disabled={isSending} 
            className="btn-submit clickable-magnetic"
          >
            {isSending ? 'Transmitting...' : (
              <>
                <FiSend /> Send Message
              </>
            )}
          </button>
        </Magnetic>

        {status && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`form-status-msg ${status === 'success' ? 'success' : 'error'}`}
          >
            {status === 'success' && <FiCheckCircle style={{ marginRight: '6px', verticalAlign: 'middle' }} />}
            {statusMsg}
          </motion.div>
        )}
      </motion.form>
    </section>
  );
}
