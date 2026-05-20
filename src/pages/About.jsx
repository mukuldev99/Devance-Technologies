import { motion } from 'framer-motion';
import { Code, Network, Brain, GraduationCap, Briefcase } from 'lucide-react';
import SectionHeading from '../components/ui/SectionHeading';
import './About.css';

export default function About() {
  const skills = [
    { icon: <Brain size={24} />, name: 'AI & Machine Learning', desc: 'Exploring how intelligent algorithms can predict maintenance needs or assist in clinical diagnostics.' },
    { icon: <Code size={24} />, name: 'Web Development', desc: 'Building intuitive webapps that simplify complex workflows.' },
    { icon: <Network size={24} />, name: 'Systems Integration', desc: 'Connecting the dots between biomedical hardware and modern communication networks.' },
  ];

  const education = [
    { degree: 'Masters in Information Communication Engineering', school: 'IOE, Pulchowk Campus', year: 'Currently Pursuing' },
    { degree: 'B.Tech in Electronics and Communication Engineering', school: 'Jawaharlal Nehru Technological University', year: 'Graduated' }
  ];

  const experience = [
    { role: 'Biomedical Service Engineer', company: 'Om Surgical Concern Pvt. Ltd.', year: 'Currently' },
    { role: 'L1 Technical Executive', company: 'Vianet Communication Pvt. Ltd.', year: 'Past' }
  ];

  return (
    <div className="section container">
      <SectionHeading title="About Me" subtitle="A little bit about who I am and what I do." />
      
      <div className="about-grid">
        <motion.div 
          className="about-image-container"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="about-image-placeholder glass-card">
            <span>[Your Photo Here]</span>
          </div>
        </motion.div>
        
        <motion.div 
          className="about-text"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3>Hi, I'm Mukul Dev</h3>
          <p className="text-secondary">
            For the past 4 years, I’ve operated at the intersection of technology and human health as a Biomedical Service Engineer. My days are spent ensuring that life-critical medical systems perform with 100% reliability—a role that has instilled in me a deep respect for precision and a "failure is not an option" mindset.
          </p>
          <p className="text-secondary">
            However, my curiosity doesn’t stop at the hardware. As an IT enthusiast and a current Master’s student in Information and Communication Engineering, I am fascinated by how data and software can optimize the physical world.
          </p>
          <p className="text-secondary">
            When I’m not recalibrating a ventilator or troubleshooting a circuit board, you’ll likely find me diving into a new codebase or researching the latest in AI-driven communication protocols.
          </p>
        </motion.div>
      </div>

      <div className="timeline-section">
        <div className="timeline-grid">
          <motion.div 
            className="timeline-column"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="timeline-header">
              <Briefcase className="timeline-header-icon" /> Experience
            </h3>
            <div className="timeline-items">
              {experience.map((item, i) => (
                <div key={i} className="timeline-item glass-card">
                  <span className="timeline-year text-accent">{item.year}</span>
                  <h4>{item.role}</h4>
                  <p className="text-secondary">{item.company}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            className="timeline-column"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="timeline-header">
              <GraduationCap className="timeline-header-icon" /> Education
            </h3>
            <div className="timeline-items">
              {education.map((item, i) => (
                <div key={i} className="timeline-item glass-card">
                  <span className="timeline-year text-accent">{item.year}</span>
                  <h4>{item.degree}</h4>
                  <p className="text-secondary">{item.school}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <div className="skills-section">
        <h3 className="skills-title">My Expertise</h3>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <motion.div 
              key={skill.name} 
              className="skill-card glass-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="skill-icon">{skill.icon}</div>
              <h4>{skill.name}</h4>
              <p className="text-secondary">{skill.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
