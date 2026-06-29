import React from 'react';
import { motion } from 'framer-motion';
import { FaFutbol, FaVolleyballBall, FaUsers, FaRunning, FaTrophy } from 'react-icons/fa';
import { resumeData } from '../../data/resumeData';
import './Activities.css';

// Match activity text to icons
const getActivityIcon = (text) => {
  const t = text.toLowerCase();
  if (t.includes('football')) return <FaFutbol size={20} />;
  if (t.includes('volleyball')) return <FaVolleyballBall size={20} />;
  if (t.includes('nss')) return <FaUsers size={20} />;
  if (t.includes('1500m') || t.includes('sprint')) return <FaRunning size={20} />;
  if (t.includes('long jump') || t.includes('jump')) return <FaTrophy size={20} />;
  return <FaTrophy size={20} />;
};

export default function Activities() {
  const { activities } = resumeData;

  return (
    <section id="activities" className="activities-section" style={{ borderBottom: 'none' }}>
      <div className="section-title-container" style={{ alignItems: 'center', textAlign: 'center' }}>
        <span className="section-num">07 // EXTRA</span>
        <h2 className="section-title">Co-Curricular & Sports</h2>
      </div>

      <div className="activities-container">
        {activities.map((activity, idx) => (
          <motion.div
            key={idx}
            className="activity-chip glass-panel"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ 
              type: "spring",
              stiffness: 260,
              damping: 20,
              delay: idx * 0.08 
            }}
          >
            {getActivityIcon(activity)}
            {activity}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
