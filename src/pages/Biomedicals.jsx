import { motion } from 'framer-motion';
import { 
  Settings, Wrench, ShieldCheck, Presentation, 
  FileText, Users, FlaskConical, Activity, 
  Droplets, TestTube, Zap, Dna, Network
} from 'lucide-react';
import SectionHeading from '../components/ui/SectionHeading';
import './Biomedicals.css';

export default function Biomedicals() {
  const responsibilities = [
    { icon: <Settings size={24} />, title: 'Installation & Commissioning', desc: 'Executing precise setup of diagnostic analyzers to meet rigorous manufacturer specifications and clinical standards.' },
    { icon: <ShieldCheck size={24} />, title: 'Preventive Maintenance', desc: 'Performing routine hardware and software checks to maximize equipment uptime in high-pressure laboratory environments.' },
    { icon: <Wrench size={24} />, title: 'Repair & Troubleshooting', desc: 'Diagnosing complex electromechanical and fluidic issues rapidly to ensure life-critical machines remain operational.' },
    { icon: <Activity size={24} />, title: 'Calibration & QC', desc: 'Fine-tuning instrumentation and validating results against global standards for unparalleled diagnostic accuracy.' },
    { icon: <Presentation size={24} />, title: 'Training & Support', desc: 'Empowering pathologists and technicians through comprehensive, hands-on operational training.' },
    { icon: <FileText size={24} />, title: 'Documentation', desc: 'Maintaining meticulous service records, field reports, and compliance documentation.' },
    { icon: <Users size={24} />, title: 'Collaboration', desc: 'Liaising between international manufacturers and local teams to deliver seamless healthcare solutions.' }
  ];

  const modalities = [
    { icon: <FlaskConical size={24} />, title: 'Biochemistry Analyzers', desc: 'Automated systems measuring chemical components in biological fluids to evaluate organ function and metabolism.' },
    { icon: <Dna size={24} />, title: 'CLIA Systems', desc: 'Highly sensitive Chemiluminescence Immunoassay analyzers utilizing light emission to detect hormones, tumor markers, and infectious diseases.' },
    { icon: <Droplets size={24} />, title: 'Hematology Analyzers', desc: 'Precision instruments that perform automated complete blood counts (CBC), analyzing and classifying cellular elements.' },
    { icon: <Activity size={24} />, title: 'Coagulation Analyzers', desc: 'Systems assessing blood clotting pathways and hemostasis, critical for pre-surgical evaluation and therapy monitoring.' },
    { icon: <TestTube size={24} />, title: 'Urine Analyzers', desc: 'Automated devices performing rapid urinalysis to detect metabolic, renal, and urinary tract disorders.' },
    { icon: <Zap size={24} />, title: 'Electrolyte Analyzers', desc: 'Specialized equipment measuring essential ions (Na+, K+, Cl-, Li+) vital for maintaining bodily homeostasis and critical care.' }
  ];

  return (
    <div className="section container">
      <SectionHeading 
        title="Biomedical Engineering" 
        subtitle="Specializing in the end-to-end technical lifecycle of advanced diagnostic systems." 
      />
      
      <div className="biomedical-intro">
        <motion.div 
          className="intro-text glass-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="intro-header">
            <h3>Om Surgical Concern Pvt. Ltd.</h3>
            <span className="text-accent">Biomedical Service Engineer</span>
          </div>
          <p className="text-secondary">
            As a key technical specialist at a leading medical equipment importer, I manage the complete technical lifecycle of advanced diagnostic systems. Serving as the <strong>Focal Person for Medica (USA)</strong>, I take primary responsibility for their product portfolio, alongside servicing world-class brands like <strong>Erba Mannheim</strong> and <strong>YHLO</strong>.
          </p>
          
          <div className="tech-bridge-callout">
            <Network className="callout-icon" />
            <div>
              <h4>Bridging Hardware & Digital Data</h4>
              <p>Leveraging my IT background and Master's studies in Information and Communication, I frequently troubleshoot complex networking interfaces between analyzers and Laboratory Information Systems (LIS), seamlessly connecting medical hardware with modern digital data management.</p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="responsibilities-section">
        <h3 className="section-subheading">Core Responsibilities</h3>
        <div className="resp-grid">
          {responsibilities.map((item, index) => (
            <motion.div 
              key={item.title}
              className="resp-card"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <div className="resp-icon">{item.icon}</div>
              <h4>{item.title}</h4>
              <p className="text-secondary">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="modalities-section">
        <h3 className="section-subheading">Modality Expertise</h3>
        <div className="modality-grid">
          {modalities.map((item, index) => (
            <motion.div 
              key={item.title}
              className="modality-card glass-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="modality-header">
                <div className="modality-icon">{item.icon}</div>
                <h4>{item.title}</h4>
              </div>
              <p className="text-secondary">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="biomedical-reflection">
        <motion.div 
          className="reflection-content"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="section-subheading">Life on the Frontlines of Healthcare Tech</h3>
          <p className="text-secondary">
            The daily life of a Biomedical Service Engineer is rarely predictable. We operate in a high-stakes environment where the margin for error is absolutely zero. When a diagnostic analyzer goes down in a busy laboratory or a critical care unit, it isn't just a technical malfunction—it is a direct bottleneck to patient diagnosis and treatment. Every day is an exercise in balancing the intense urgency of emergency repairs with the meticulous patience required to recalibrate complex electromechanical and fluidic systems.
          </p>
          <p className="text-secondary">
            This field demands far more than just technical acumen; it requires immense sensitivity and situational awareness. A microscopic deviation in a Chemiluminescence Immunoassay (CLIA) calibration or a misaligned optic in a Biochemistry analyzer can lead to false clinical results, directly altering patient care pathways. Because of this, our work is defined by strict adherence to global compliance standards, rigorous quality control routines, and an unwavering "failure is not an option" mindset.
          </p>
          <p className="text-secondary">
            Ultimately, being a Biomedical Engineer means standing at the silent forefront of medicine. While doctors and nurses are the visible heroes treating patients, we are the ones ensuring their tools—the very eyes and ears of modern diagnostics—are performing flawlessly behind the scenes. It is a career that beautifully marries the cold, analytical logic of engineering with the profound, empathetic responsibility of human health.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
