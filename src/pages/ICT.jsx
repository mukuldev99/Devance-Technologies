import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Brain, Lock, Cpu, Radio, Network, 
  Binary, Zap, Landmark, HeartPulse, Database, X,
  ChevronRight, Layers, Wifi, Activity
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import SectionHeading from '../components/ui/SectionHeading';
import './ICT.css';

export default function ICT() {
  const navigate = useNavigate();
  const [activeTopic, setActiveTopic] = useState(null);
  const [topicContent, setTopicContent] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSelectTopic = async (topic) => {
    setActiveTopic(topic);
    setLoading(true);
    setTopicContent('');
    try {
      const mdModules = import.meta.glob('../content/ict/*.md', { query: '?raw', import: 'default' });
      const path = `../content/ict/${topic.id}.md`;
      if (mdModules[path]) {
        const rawContent = await mdModules[path]();
        setTopicContent(rawContent);
      } else {
        setTopicContent('Content file not found.');
      }
    } catch (err) {
      console.error(err);
      setTopicContent('Error loading content. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const topics = [
    {
      id: 'neural-networks',
      title: 'Neural Networks',
      category: 'Artificial Intelligence',
      icon: <Brain size={28} />,
      shortDesc: 'Deep Learning models inspired by human brain structures designed to recognize complex patterns.'
    },
    {
      id: 'network-security',
      title: 'Network Security',
      category: 'Cybersecurity',
      icon: <Lock size={28} />,
      shortDesc: 'Mechanisms and strategies implemented to protect data integrity, confidentiality, and network access.'
    },
    {
      id: 'ai-ml',
      title: 'AI / ML',
      category: 'Data Science',
      icon: <Cpu size={28} />,
      shortDesc: 'Algorithms that enable computers to learn from data and make autonomous decisions without explicit programming.'
    },
    {
      id: 'telecommunications',
      title: 'Telecommunications',
      category: 'Communication',
      icon: <Radio size={28} />,
      shortDesc: 'The science and technology of transmitting information over long distances via electrical, optical, or electromagnetic systems.'
    },
    {
      id: 'computer-networks',
      title: 'Computer Networks',
      category: 'Infrastructure',
      icon: <Network size={28} />,
      shortDesc: 'The digital backbone connecting computers and physical hardware for seamless data sharing and communication.'
    },
    {
      id: 'information-theory',
      title: 'Information Theory',
      category: 'Mathematics & Science',
      icon: <Binary size={28} />,
      shortDesc: 'The mathematical study of coding, transmitting, and compression of digital information.'
    },
    {
      id: 'electronics',
      title: 'Electronics',
      category: 'Hardware',
      icon: <Zap size={28} />,
      shortDesc: 'Design and implementation of physical semiconductor circuits and microcontrollers that govern automated systems.'
    },
    {
      id: 'e-governance',
      title: 'E-Governance',
      category: 'Public Tech',
      icon: <Landmark size={28} />,
      shortDesc: 'The application of information technology to deliver state services, citizen communication, and administrative transactions.'
    },
    {
      id: 'biomedicals',
      title: 'Biomedical Engineering',
      category: 'Healthcare Tech',
      icon: <HeartPulse size={28} />,
      shortDesc: 'Engineering principles applied to medical device diagnostics, sensor calibrations, and healthcare machinery maintenance.'
    },
    {
      id: 'lis-his',
      title: 'LIS / HIS',
      category: 'Healthcare Systems',
      icon: <Database size={28} />,
      shortDesc: 'Integrated software platforms managing laboratory workflow automation and comprehensive hospital patient records.'
    },
    {
      id: 'digital-electronics',
      title: 'Digital Electronics',
      category: 'Logic Design',
      icon: <Layers size={28} />,
      shortDesc: 'Foundations of binary math, logic gate combinations, flip-flops, and sequential finite state machines.'
    },
    {
      id: 'iot',
      title: 'Internet of Things',
      category: 'Connected Tech',
      icon: <Wifi size={28} />,
      shortDesc: 'Connecting real-world sensors, edge gateways, and messaging protocols to the cloud.'
    },
    {
      id: 'circuit-analysis',
      title: 'Circuit Analysis',
      category: 'Electrical Theory',
      icon: <Activity size={28} />,
      shortDesc: 'Mathematical modeling of network voltages and currents using fundamental physical circuit laws.'
    }
  ];

  return (
    <div className="section container">
      <SectionHeading 
        title="ICT Study Domains" 
        subtitle="Exploring the core domains of Information, Communication, and Biomedical Technologies." 
      />
      
      <div className="ict-grid">
        {topics.map((item, index) => (
          <motion.div 
            key={item.id}
            className="ict-card glass-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            onClick={() => handleSelectTopic(item)}
            whileHover={{ y: -5 }}
          >
            <div className="ict-card-header">
              <span className="ict-category">{item.category}</span>
              <div className="ict-icon">{item.icon}</div>
            </div>
            <h3 className="ict-title">{item.title}</h3>
            <p className="ict-desc text-secondary">{item.shortDesc}</p>
            <div className="ict-card-footer">
              <span className="learn-more">Explore Domain <ChevronRight size={16} /></span>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div 
        className="ict-cta-section glass-card"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h3 className="cta-title">Curious about any of these subjects?</h3>
        <p className="cta-desc text-secondary">
          If you have questions, need engineering resources, or want to collaborate on research projects, feel free to reach out.
        </p>
        <button className="queries-btn" onClick={() => navigate('/contact')}>
          Any Queries?
        </button>
      </motion.div>

      <AnimatePresence>
        {activeTopic && (
          <motion.div 
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveTopic(null)}
          >
            <motion.div 
              className="modal-content glass-card"
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modal-close" onClick={() => setActiveTopic(null)} aria-label="Close modal">
                <X size={20} />
              </button>
              
              <div className="modal-header">
                <span className="modal-category text-accent">{activeTopic.category}</span>
                <h2 className="modal-title">{activeTopic.title}</h2>
              </div>

              <div className="modal-body">
                {loading ? (
                  <div className="skeleton-loader">
                    <div className="skeleton-line title"></div>
                    <div className="skeleton-line long"></div>
                    <div className="skeleton-line long"></div>
                    <div className="skeleton-line short"></div>
                  </div>
                ) : (
                  <>
                    <div className="markdown-body">
                      <ReactMarkdown>{topicContent}</ReactMarkdown>
                    </div>
                    <div className="modal-footer">
                      <button className="queries-btn" onClick={() => navigate('/contact')}>
                        Any Queries?
                      </button>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
