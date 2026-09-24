import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';

type ProjectItem = {
  title: string;
  category: string;
  desc: string;
  tags: string[];
};

const projects: ProjectItem[] = [
  { title: 'FinTrack Dashboard', category: 'Web App', desc: 'A financial tracking dashboard with real-time analytics and reporting.', tags: ['React', 'Supabase', 'Charts'] },
  { title: 'ShopWave E-Commerce', category: 'E-Commerce', desc: 'Full-featured online store with cart, payments, and inventory management.', tags: ['Next.js', 'Stripe', 'PostgreSQL'] },
  { title: 'AI Content Studio', category: 'AI Tool', desc: 'AI-powered content generation platform with multi-language support.', tags: ['React', 'OpenAI', 'TailwindCSS'] },
  { title: 'TaskFlow PM', category: 'Web App', desc: 'Project management tool with Kanban boards, team collaboration, and time tracking.', tags: ['Vue', 'Node.js', 'WebSocket'] },
  { title: 'MedBook Portal', category: 'Web App', desc: 'Healthcare appointment booking system with doctor schedules and patient records.', tags: ['React', 'Express', 'MongoDB'] },
  { title: 'PixelForge CMS', category: 'Custom Dev', desc: 'Custom content management system with drag-and-drop page builder.', tags: ['Next.js', 'GraphQL', 'Prisma'] },
  { title: 'ChatBot Pro', category: 'AI Tool', desc: 'Intelligent customer support chatbot with NLP and sentiment analysis.', tags: ['Python', 'TensorFlow', 'FastAPI'] },
  { title: 'CloudSync API', category: 'Custom Dev', desc: 'Enterprise API gateway with rate limiting, auth, and monitoring.', tags: ['Go', 'Docker', 'Kubernetes'] },
  { title: 'EduLearn Platform', category: 'Web App', desc: 'Online learning platform with video courses, quizzes, and certificates.', tags: ['React', 'Django', 'Redis'] },
];

const categories = ['All', 'Web App', 'E-Commerce', 'AI Tool', 'Custom Dev'];

export default function Portfolio() {
  const [filter, setFilter] = useState('All');

  const filtered = filter === 'All' ? projects : projects.filter((p) => p.category === filter);

  return (
    <div className="min-h-screen bg-black pt-24">
      {/* Header */}
      <section className="py-20 spider-web-bg">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-red-500 font-medium text-sm uppercase tracking-widest mb-3">Our Work</p>
          <h1 className="font-display text-5xl md:text-6xl text-white mb-6">
            Projects We're <span className="text-red-500 text-glow-red">Proud Of</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A selection of our recent work across web development, custom software, and AI tools.
          </p>
        </div>
      </section>

      {/* Filter */}
      <section className="py-8 bg-black">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
                filter === cat
                  ? 'btn-primary'
                  : 'bg-gray-900 text-gray-400 hover:text-white hover:bg-gray-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-12 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project, i) => (
              <div key={i} className="card-gradient rounded-2xl overflow-hidden group">
                {/* Placeholder visual */}
                <div className="h-48 bg-gradient-to-br from-red-600/20 via-black to-gray-900 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 web-pattern opacity-30" />
                  <div className="font-display text-6xl text-red-600/20 group-hover:text-red-600/40 transition-colors">
                    {project.title.charAt(0)}
                  </div>
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-red-600/20 border border-red-600/30 text-xs text-red-400 font-medium">
                    {project.category}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-display text-xl text-white mb-2">{project.title}</h3>
                  <p className="text-sm text-gray-400 mb-4 leading-relaxed">{project.desc}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, j) => (
                      <span key={j} className="px-2 py-1 rounded bg-gray-800 text-xs text-gray-400">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button className="flex items-center gap-2 text-sm text-red-500 hover:text-red-400 transition-colors">
                    View Details <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-950">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-display text-4xl text-white mb-6">
            Want To Be Our <span className="text-red-500 text-glow-red">Next Success Story?</span>
          </h2>
          <p className="text-gray-400 text-lg mb-8">Let's create something amazing together.</p>
          <Link to="/contact" className="btn-primary px-10 py-4 rounded-lg inline-flex items-center gap-2 text-lg">
            Start Your Project <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
