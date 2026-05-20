import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { Github } from '../components/ui/Icons';
import SectionHeading from '../components/ui/SectionHeading';
import './Projects.css';

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-featured modern e-commerce platform built with React, Node.js, and Stripe integration for seamless checkout.',
      tags: ['React', 'Node.js', 'PostgreSQL', 'Stripe'],
      github: '#',
      live: '#'
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'A collaborative task management tool with real-time updates using WebSockets, drag-and-drop functionality, and analytics.',
      tags: ['Vue', 'Firebase', 'Tailwind'],
      github: '#',
      live: '#'
    },
    {
      id: 3,
      title: 'AI Image Generator',
      description: 'A web application that leverages OpenAI API to generate unique images based on user prompts. Includes gallery and social sharing.',
      tags: ['Next.js', 'OpenAI', 'Prisma'],
      github: '#',
      live: '#'
    }
  ];

  return (
    <div className="section container">
      <SectionHeading title="My Projects" subtitle="A selection of my recent work and experiments." />
      
      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.div 
            key={project.id}
            className="project-card glass-card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
          >
            <div className="project-image-placeholder">
              <span>Project Preview</span>
            </div>
            <div className="project-content">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc text-secondary">{project.description}</p>
              
              <div className="project-tags">
                {project.tags.map(tag => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
              
              <div className="project-links">
                <a href={project.github} target="_blank" rel="noreferrer" className="project-link">
                  <Github size={18} /> Code
                </a>
                <a href={project.live} target="_blank" rel="noreferrer" className="project-link primary-link">
                  <ExternalLink size={18} /> Live Demo
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
