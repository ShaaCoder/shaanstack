import { Link } from 'react-router-dom';
import { Code, AppWindow, Layers, Brain, Smartphone, Search, Cloud, ShoppingCart, ArrowRight, Check } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Code,
      title: 'Web Development',
      desc: 'Custom websites built with modern frameworks like React, Next.js, and Vue. Fast, responsive, and SEO-ready.',
      features: ['Responsive Design', 'SEO Optimization', 'Performance Tuning', 'CMS Integration'],
    },
    {
      icon: AppWindow,
      title: 'Web Applications',
      desc: 'Full-stack web applications with authentication, dashboards, real-time features, and more.',
      features: ['User Authentication', 'Admin Dashboards', 'API Development', 'Real-time Features'],
    },
    {
      icon: Layers,
      title: 'Custom Development',
      desc: 'Tailored software solutions for unique business requirements that off-the-shelf tools cannot solve.',
      features: ['Custom APIs', 'Database Design', 'Third-party Integrations', 'Legacy System Modernization'],
    },
    {
      icon: Brain,
      title: 'AI Tools & Integrations',
      desc: 'Harness the power of AI with custom chatbots, automation tools, and ML integrations.',
      features: ['AI Chatbots', 'Process Automation', 'ML Model Integration', 'Natural Language Processing'],
    },
    {
      icon: Smartphone,
      title: 'Mobile-First Design',
      desc: 'Every project we build is optimized for mobile from the ground up, not as an afterthought.',
      features: ['Responsive Layouts', 'Touch-Optimized UI', 'PWA Support', 'Cross-Platform Testing'],
    },
    {
      icon: Search,
      title: 'SEO & Analytics',
      desc: 'Get found by your customers with our SEO expertise and comprehensive analytics setup.',
      features: ['Technical SEO Audit', 'Keyword Strategy', 'Analytics Setup', 'Performance Monitoring'],
    },
    {
      icon: Cloud,
      title: 'Cloud & DevOps',
      desc: 'Scalable cloud infrastructure, CI/CD pipelines, and deployment automation.',
      features: ['Cloud Architecture', 'CI/CD Pipelines', 'Container Orchestration', 'Monitoring & Alerts'],
    },
    {
      icon: ShoppingCart,
      title: 'E-Commerce Solutions',
      desc: 'Online stores that convert. From small shops to enterprise-level commerce platforms.',
      features: ['Shopping Cart', 'Payment Gateway', 'Inventory Management', 'Order Tracking'],
    },
  ];

  const process = [
    { step: '01', title: 'Discovery', desc: 'We learn about your business, goals, and requirements.' },
    { step: '02', title: 'Design', desc: 'We create wireframes, mockups, and prototypes for your review.' },
    { step: '03', title: 'Develop', desc: 'We build your solution with clean, tested, scalable code.' },
    { step: '04', title: 'Deploy', desc: 'We launch, monitor, and support your product post-release.' },
  ];

  return (
    <div className="min-h-screen bg-black pt-24">
      {/* Header */}
      <section className="py-20 spider-web-bg">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-red-500 font-medium text-sm uppercase tracking-widest mb-3">Our Services</p>
          <h1 className="font-display text-5xl md:text-6xl text-white mb-6">
            Everything You Need To <span className="text-red-500 text-glow-red">Succeed Online</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            From a single landing page to a full-scale web application, we provide the full spectrum
            of digital services to bring your vision to life.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service, i) => (
              <div key={i} className="card-gradient rounded-2xl p-8 group">
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-xl bg-red-600/10 border border-red-600/20 flex items-center justify-center flex-shrink-0 group-hover:bg-red-600 group-hover:border-red-600 transition-all">
                    <service.icon className="w-7 h-7 text-red-500 group-hover:text-white transition-colors" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-2xl text-white mb-3">{service.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed mb-4">{service.desc}</p>
                    <div className="grid grid-cols-2 gap-2">
                      {service.features.map((feature, j) => (
                        <div key={j} className="flex items-center gap-2 text-sm text-gray-300">
                          <Check className="w-4 h-4 text-red-500 flex-shrink-0" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-gradient-to-b from-black to-gray-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-red-500 font-medium text-sm uppercase tracking-widest mb-3">How We Work</p>
            <h2 className="font-display text-4xl md:text-5xl text-white">Our Process</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {process.map((item, i) => (
              <div key={i} className="relative">
                <div className="card-gradient rounded-2xl p-8 text-center">
                  <div className="font-display text-5xl text-red-500/30 mb-4">{item.step}</div>
                  <h3 className="font-display text-xl text-white mb-3">{item.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
                </div>
                {i < process.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-red-600/30" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-black">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-display text-4xl text-white mb-6">
            Ready To Get <span className="text-red-500 text-glow-red">Started?</span>
          </h2>
          <p className="text-gray-400 text-lg mb-8">Tell us about your project and get a free quote today.</p>
          <Link to="/contact" className="btn-primary px-10 py-4 rounded-lg inline-flex items-center gap-2 text-lg">
            Contact Us <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
