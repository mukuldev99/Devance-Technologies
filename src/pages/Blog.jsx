import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import { Calendar, ArrowLeft } from 'lucide-react';
import SectionHeading from '../components/ui/SectionHeading';
import './Blog.css';

export default function Blog() {
  const [posts, setPosts] = useState([]);
  const [activePost, setActivePost] = useState(null);

  useEffect(() => {
    // Dynamically import all markdown files
    const loadPosts = async () => {
      const mdModules = import.meta.glob('../content/blog/*.md', { query: '?raw', import: 'default' });
      const loadedPosts = [];

      for (const path in mdModules) {
        const rawContent = await mdModules[path]();
        // A simple frontmatter parser for title, date, summary
        const frontmatterMatch = rawContent.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
        
        let title = 'Untitled';
        let date = 'Unknown Date';
        let summary = '';
        let content = rawContent;

        if (frontmatterMatch) {
          const fm = frontmatterMatch[1];
          content = frontmatterMatch[2];
          
          const titleMatch = fm.match(/title:\s*"?([^"\n]+)"?/);
          const dateMatch = fm.match(/date:\s*"?([^"\n]+)"?/);
          const summaryMatch = fm.match(/summary:\s*"?([^"\n]+)"?/);
          
          if (titleMatch) title = titleMatch[1];
          if (dateMatch) date = dateMatch[1];
          if (summaryMatch) summary = summaryMatch[1];
        }

        loadedPosts.push({ id: path, title, date, summary, content });
      }

      // Sort by date descending
      loadedPosts.sort((a, b) => new Date(b.date) - new Date(a.date));
      setPosts(loadedPosts);
    };

    loadPosts();
  }, []);

  if (activePost) {
    return (
      <div className="section container blog-post-view">
        <button className="back-btn" onClick={() => setActivePost(null)}>
          <ArrowLeft size={18} /> Back to Blog
        </button>
        <motion.article 
          className="blog-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="blog-post-header">
            <h1 className="blog-post-title">{activePost.title}</h1>
            <div className="blog-post-meta">
              <Calendar size={16} /> {activePost.date}
            </div>
          </div>
          <div className="markdown-body">
            <ReactMarkdown>{activePost.content}</ReactMarkdown>
          </div>
        </motion.article>
      </div>
    );
  }

  return (
    <div className="section container">
      <SectionHeading title="Blog" subtitle="My thoughts, learnings, and technical writings." />
      
      <div className="blog-list">
        {posts.map((post, index) => (
          <motion.div 
            key={post.id} 
            className="blog-card glass-card"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            onClick={() => setActivePost(post)}
          >
            <div className="blog-meta">
              <Calendar size={16} /> {post.date}
            </div>
            <h3 className="blog-title">{post.title}</h3>
            <p className="blog-summary text-secondary">{post.summary}</p>
            <span className="read-more">Read Article &rarr;</span>
          </motion.div>
        ))}
        {posts.length === 0 && (
          <p className="text-secondary text-center">No blog posts found. Add some .md files to src/content/blog!</p>
        )}
      </div>
    </div>
  );
}
