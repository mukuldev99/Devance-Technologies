import { motion } from 'framer-motion';
import { Mail, MapPin, Send } from 'lucide-react';

const Facebook = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);
import SectionHeading from '../components/ui/SectionHeading';
import Button from '../components/ui/Button';
import './Contact.css';

export default function Contact() {
  return (
    <div className="section container">
      <SectionHeading title="Get In Touch" subtitle="Have a project in mind? Let's talk about it." />
      
      <div className="contact-grid">
        <motion.div 
          className="contact-info"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h3>Contact Information</h3>
          <p className="text-secondary mb-4">
            Feel free to reach out if you have any questions or just want to connect.
          </p>
          
          <div className="info-item">
            <div className="info-icon"><Mail size={20} /></div>
            <div>
              <h4>Email</h4>
              <p className="text-secondary">dev.mukul96@gmail.com</p>
            </div>
          </div>
          
          <div className="info-item">
            <div className="info-icon"><MapPin size={20} /></div>
            <div>
              <h4>Location</h4>
              <p className="text-secondary">Kathmandu, Nepal</p>
            </div>
          </div>

          <div className="info-item">
            <div className="info-icon"><Facebook size={20} /></div>
            <div>
              <h4>Facebook</h4>
              <p className="text-secondary">www.facebook.com/mukuldev99</p>
            </div>
          </div>
        </motion.div>
        
        <motion.form 
          className="contact-form glass-card"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input type="text" id="name" placeholder="John Doe" className="form-input" />
          </div>
          
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" placeholder="john@example.com" className="form-input" />
          </div>
          
          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea id="message" rows="5" placeholder="Your message here..." className="form-input"></textarea>
          </div>
          
          <Button variant="primary" icon={<Send size={18} />} className="w-full">
            Send Message
          </Button>
        </motion.form>
      </div>
    </div>
  );
}
