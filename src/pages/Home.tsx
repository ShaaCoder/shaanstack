import { Link, useSearchParams } from 'react-router-dom';
import { useEffect } from 'react';
import { ArrowRight, Code, AppWindow, Brain, Layers, Zap, Shield, CheckCircle, TrendingUp } from 'lucide-react';
import { setReferralCookie, trackReferralClick } from '@/lib/referral';

export default function Home() {
  const [searchParams] = useSearchParams();
  const refCode = searchParams.get('ref');

  useEffect(() => {
    if (!refCode) return;
    setReferralCookie(refCode);
    trackReferralClick(refCode);
  }, [refCode]);

  const services = [
    { icon: Code, title: 'Web Development', desc: 'Lightning-fast, SEO-optimized websites built with modern frameworks.' },
    { icon: AppWindow, title: 'Web Apps', desc: 'Full-featured web applications tailored to your business needs.' },
    { icon: Layers, title: 'Custom Development', desc: 'Bespoke software solutions for unique business challenges.' },
    { icon: Brain, title: 'AI Tools', desc: 'Cutting-edge AI integrations and tools that give you the edge.' },
  ];

  const stats = [
    { value: '50+', label: 'Projects Delivered' },
    { value: '30+', label: 'Happy Clients' },
    { value: '5+', label: 'Years Experience' },
    { value: '100%', label: 'Satisfaction' },
  ];

  return (
    <div className="min-h-screen bg-black">
      {/* Hero */}
      <section className="relative min-h-screen hero-gradient spider-web-bg flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 web-pattern opacity-30" />
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-600/10 border border-red-600/30 mb-8 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse-red" />
            <span className="text-sm text-red-400 font-medium">Available for new projects</span>
          </div>

          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-white leading-tight mb-6 animate-slide-up">
            We Build The <span className="text-red-500 text-glow-red">Web</span>
            <br />
            That Builds Your <span className="text-red-500 text-glow-red">Business</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            From stunning websites to powerful web apps, custom development, and AI tools —
            we deliver solutions that scale with your vision.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <Link to="/contact" className="btn-primary px-8 py-4 rounded-lg flex items-center justify-center gap-2 text-lg">
              Start Your Project <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/portfolio" className="btn-outline px-8 py-4 rounded-lg flex items-center justify-center gap-2 text-lg">
              View Our Work
            </Link>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent" />
      </section>

      {/* Stats */}
      <section className="py-16 bg-black border-y border-red-600/10">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="font-display text-4xl md:text-5xl text-red-500 text-glow-red mb-2">{stat.value}</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-black spider-web-bg">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-red-500 font-medium text-sm uppercase tracking-widest mb-3">What We Do</p>
            <h2 className="font-display text-4xl md:text-5xl text-white mb-4">Our Core Services</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              We offer a full suite of digital services to take your business from idea to impact.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, i) => (
              <div key={i} className="card-gradient rounded-2xl p-8 group">
                <div className="w-14 h-14 rounded-xl bg-red-600/10 border border-red-600/20 flex items-center justify-center mb-6 group-hover:bg-red-600 group-hover:border-red-600 transition-all">
                  <service.icon className="w-7 h-7 text-red-500 group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-display text-xl text-white mb-3">{service.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/services" className="inline-flex items-center gap-2 text-red-500 hover:text-red-400 font-medium transition-colors">
              Explore all services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-gradient-to-b from-black to-gray-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-red-500 font-medium text-sm uppercase tracking-widest mb-3">Why WebSpider</p>
              <h2 className="font-display text-4xl md:text-5xl text-white mb-6">
                We Don't Just Code.
                <br />
                We <span className="text-red-500">Deliver Results.</span>
              </h2>
              <p className="text-gray-400 mb-8 leading-relaxed">
                Our team combines technical expertise with creative vision to build digital
                products that don't just look great — they perform great. Every project is
                treated as if it were our own.
              </p>

              <div className="space-y-4">
                {[
                  { icon: Zap, text: 'Rapid development with agile methodology' },
                  { icon: Shield, text: 'Secure, scalable, and maintainable code' },
                  { icon: TrendingUp, text: 'SEO-optimized and conversion-focused' },
                  { icon: CheckCircle, text: 'Dedicated support from start to finish' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-red-600/10 border border-red-600/20 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-red-500" />
                    </div>
                    <span className="text-gray-300">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="card-gradient rounded-3xl p-8 glow-red">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-black/50 rounded-2xl p-6 border border-red-600/10">
                    <div className="font-display text-3xl text-red-500 mb-1">24/7</div>
                    <div className="text-sm text-gray-400">Support Available</div>
                  </div>
                  <div className="bg-black/50 rounded-2xl p-6 border border-red-600/10">
                    <div className="font-display text-3xl text-red-500 mb-1">48h</div>
                    <div className="text-sm text-gray-400">Avg. Response Time</div>
                  </div>
                  <div className="bg-black/50 rounded-2xl p-6 border border-red-600/10">
                    <div className="font-display text-3xl text-red-500 mb-1">99.9%</div>
                    <div className="text-sm text-gray-400">Uptime Guarantee</div>
                  </div>
                  <div className="bg-black/50 rounded-2xl p-6 border border-red-600/10">
                    <div className="font-display text-3xl text-red-500 mb-1">∞</div>
                    <div className="text-sm text-gray-400">Revisions Until Happy</div>
                  </div>
                </div>
                <div className="mt-6 p-6 bg-gradient-to-r from-red-600/20 to-transparent rounded-2xl border border-red-600/20">
                  <p className="text-white font-medium text-lg mb-2">Ready to get started?</p>
                  <p className="text-gray-400 text-sm mb-4">Let's build something amazing together.</p>
                  <Link to="/contact" className="btn-primary px-6 py-3 rounded-lg inline-flex items-center gap-2">
                    Get a Free Quote <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-black">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-display text-4xl md:text-6xl text-white mb-6">
            Let's Build Something <span className="text-red-500 text-glow-red">Extraordinary</span>
          </h2>
          <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
            Have a project in mind? We'd love to hear about it. Get in touch and let's make it happen.
          </p>
          <Link to="/contact" className="btn-primary px-10 py-4 rounded-lg inline-flex items-center gap-2 text-lg">
            Get In Touch <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
