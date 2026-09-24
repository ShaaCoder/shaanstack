import { Link } from 'react-router-dom';
import {
  Target,
  Eye,
  Users,
  Award,
  ArrowRight,
  Code,
  Brain,
  Heart,
  Lightbulb,
  Rocket,
  CheckCircle2,
  BriefcaseBusiness,
} from 'lucide-react';
import shantanuimg from '../../public/shantanubhoraimg.jpg'
export default function About() {
  const values = [
    {
      icon: Code,
      title: 'Clean & Scalable Code',
      desc: 'I build clean, maintainable and scalable webapplications designed to grow with your business.',
    },
    {
      icon: Brain,
      title: 'Problem Solving',
      desc: 'I focus on understanding the real business problem before choosing the right technical solution.',
    },
    {
      icon: Heart,
      title: 'Business First',
      desc: 'I build technology around real business needs, improving efficiency and creating measurable value.',
    },
    {
      icon: Lightbulb,
      title: 'Smart Innovation',
      desc: 'I use modern webtechnologies, automation and AI to create practical digital solutions.',
    },
  ];

  const services = [
    'Custom Website Development',
    'Full-Stack webApplications',
    'Business Management Systems',
    'E-commerce Development',
    'Admin Dashboards & ERP Systems',
    'AI-Powered Business Solutions',
  ];

  const stats = [
    {
      icon: Users,
      value: '30+',
      label: 'Clients',
    },
    {
      icon: Award,
      value: '50+',
      label: 'Projects',
    },
    {
      icon: Rocket,
      value: '5+',
      label: 'Years Experience',
    },
    {
      icon: Heart,
      value: '100%',
      label: 'Commitment',
    },
  ];

  return (
    <div className="min-h-screen bg-black pt-24 overflow-hidden">

      {/* =====================================================
          HERO
      ===================================================== */}
      <section className="relative py-16 md:py-20 lg:py-24 spider-web-bg">

        {/* Background Glow */}
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-red-600/10 blur-[140px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 relative">

          <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center">

            {/* ================= CONTENT ================= */}
            <div className="order-2 lg:order-1">

              <p className="text-red-500 font-semibold text-sm uppercase tracking-[0.25em] mb-4">
                About Shantanu Bhora
              </p>

              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl xl:text-7xl text-white leading-[0.95] mb-7">

                I Build Digital

                <span className="block text-red-500 text-glow-red mt-2">
                  Solutions That
                </span>

                <span className="block text-red-500 text-glow-red">
                  Solve Problems
                </span>

              </h1>

              <p className="text-gray-400 text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl mb-8">

                I'm{' '}

                <strong className="text-white">
                  Shantanu Bhora
                </strong>

                , a developer, coder and business problem solver focused on
                building modern websites, webapplications and custom software
                solutions that help businesses work smarter and grow online.

              </p>

              {/* Skills */}
              <div className="flex flex-wrap gap-2 mb-8">

                {[
                  'webDeveloper',
                  'Full-Stack Developer',
                  'Problem Solver',
                  'Business Solutions',
                ].map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-full border border-red-600/20 bg-red-600/5 text-gray-300 text-xs sm:text-sm"
                  >
                    {skill}
                  </span>
                ))}

              </div>

              {/* Buttons */}
              <div className="flex flex-wrap gap-4">

                <Link
                  to="/contact"
                  className="btn-primary px-7 py-3.5 rounded-lg inline-flex items-center gap-2 font-semibold"
                >
                  Work With Me
                  <ArrowRight className="w-5 h-5" />
                </Link>

                <Link
                  to="/portfolio"
                  className="px-7 py-3.5 rounded-lg inline-flex items-center gap-2 border border-red-600/30 text-white hover:bg-red-600/10 hover:border-red-500/50 transition-all"
                >
                  View My Work
                </Link>

              </div>

            </div>

            {/* ================= IMAGE ================= */}
            <div className="order-1 lg:order-2 flex justify-center lg:justify-end">

              <div className="relative w-full max-w-[390px]">

                {/* Outer Glow */}
                <div className="absolute -inset-8 bg-red-600/10 blur-[70px] rounded-full pointer-events-none" />

                {/* Decorative Ring */}
                <div className="absolute -inset-3 rounded-[2rem] border border-red-600/10 rotate-2 pointer-events-none" />

                {/* Image */}
                <div className="relative h-[480px] sm:h-[540px] md:h-[580px] w-full rounded-[2rem] overflow-hidden border border-red-600/30 bg-gradient-to-b from-red-600/10 via-black to-black shadow-[0_0_60px_rgba(220,38,38,0.12)]">

                  <img
                    src={shantanuimg}
                    alt="Shantanu Bhora - webDeveloper, Full Stack Developer and Business Problem Solver"
                    className="w-full h-full object-cover object-top"
                  />

                  {/* Bottom Gradient */}
                  <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

                </div>

                {/* ================= FLOATING BADGE ================= */}
                <div className="absolute bottom-5 -left-3 sm:-left-8 bg-black/95 backdrop-blur-md border border-red-600/30 rounded-2xl px-4 sm:px-5 py-3.5 shadow-2xl">

                  <div className="flex items-center gap-3">

                    <div className="w-10 h-10 rounded-xl bg-red-600/10 border border-red-600/20 flex items-center justify-center">
                      <Code className="w-5 h-5 text-red-500" />
                    </div>

                    <div>
                      <p className="text-white font-semibold text-sm sm:text-base">
                        Developer
                      </p>

                      <p className="text-gray-500 text-xs">
                        Code • Build • Solve
                      </p>
                    </div>

                  </div>

                </div>

                {/* Small Top Badge */}
                <div className="absolute top-5 -right-2 sm:-right-5 px-4 py-2 rounded-full bg-black/90 border border-red-600/20 backdrop-blur-md">
                  <span className="text-red-500 text-xs font-semibold">
                    DIGITAL SOLUTIONS
                  </span>
                </div>

              </div>

            </div>

          </div>
        </div>
      </section>


      {/* =====================================================
          PERSONAL STORY
      ===================================================== */}
      <section className="py-20 md:py-24 bg-black">

        <div className="max-w-6xl mx-auto px-5 sm:px-6">

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16 items-start">

            <div className="lg:col-span-2">

              <p className="text-red-500 font-semibold text-sm uppercase tracking-[0.2em] mb-3">
                My Story
              </p>

              <h2 className="font-display text-4xl md:text-5xl text-white leading-tight">

                More Than Just

                <span className="block text-red-500 mt-1">
                  Writing Code
                </span>

              </h2>

            </div>

            <div className="lg:col-span-3 space-y-5 text-gray-400 leading-relaxed text-base md:text-lg">

              <p>
                I'm{' '}
                <strong className="text-white">
                  Shantanu Bhora
                </strong>
                , a developer passionate about technology, webdevelopment and
                solving real-world business problems through software.
              </p>

              <p>
                My approach is simple: I don't just build websites because a
                business needs a website. I first try to understand the
                business, its customers, workflow and the problems that slow
                it down.
              </p>

              <p>
                From custom websites and e-commerce platforms to dashboards,
                ERP systems, automation and AI-powered applications, I focus on
                turning ideas and business requirements into useful digital
                products.
              </p>

              <p>
                I believe technology should make a business{' '}
                <span className="text-white font-medium">
                  faster, smarter and easier to manage
                </span>
                {' '}— not make things more complicated.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          MISSION / VISION
      ===================================================== */}
      <section className="py-20 md:py-24 bg-gradient-to-b from-black to-gray-950">

        <div className="max-w-7xl mx-auto px-5 sm:px-6">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Mission */}
            <div className="card-gradient rounded-2xl p-8 md:p-10 hover:border-red-600/20 transition-all">

              <div className="w-14 h-14 rounded-xl bg-red-600/10 border border-red-600/20 flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-red-500" />
              </div>

              <h3 className="font-display text-2xl text-white mb-4">
                My Mission
              </h3>

              <p className="text-gray-400 leading-relaxed">
                My mission is to help businesses use technology effectively by
                building reliable websites, webapplications and software
                solutions that solve real problems and support long-term
                growth.
              </p>

            </div>


            {/* Vision */}
            <div className="card-gradient rounded-2xl p-8 md:p-10 hover:border-red-600/20 transition-all">

              <div className="w-14 h-14 rounded-xl bg-red-600/10 border border-red-600/20 flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-red-500" />
              </div>

              <h3 className="font-display text-2xl text-white mb-4">
                My Vision
              </h3>

              <p className="text-gray-400 leading-relaxed">
                My vision is to become a trusted technology partner for
                businesses that want to transform their ideas, processes and
                challenges into practical digital products.
              </p>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          WHAT I DO
      ===================================================== */}
      <section className="py-20 md:py-24 bg-black">

        <div className="max-w-7xl mx-auto px-5 sm:px-6">

          <div className="text-center mb-14">

            <p className="text-red-500 font-semibold text-sm uppercase tracking-[0.2em] mb-3">
              What I Do
            </p>

            <h2 className="font-display text-4xl md:text-5xl text-white">

              Turning Business Problems Into

              <span className="block md:inline text-red-500 md:ml-2">
                Digital Solutions
              </span>

            </h2>

            <p className="text-gray-400 max-w-2xl mx-auto mt-5 leading-relaxed">
              I work with businesses to design and develop technology that
              solves practical problems, improves operations and creates
              better digital experiences.
            </p>

          </div>


          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

            {services.map((service) => (

              <div
                key={service}
                className="card-gradient rounded-2xl p-6 flex items-center gap-4 group hover:border-red-600/30 hover:-translate-y-1 transition-all duration-300"
              >

                <div className="w-10 h-10 rounded-lg bg-red-600/10 border border-red-600/10 flex items-center justify-center shrink-0 group-hover:bg-red-600 transition-all">

                  <CheckCircle2 className="w-5 h-5 text-red-500 group-hover:text-white" />

                </div>

                <span className="text-white font-medium">
                  {service}
                </span>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* =====================================================
          CORE VALUES
      ===================================================== */}
      <section className="py-20 md:py-24 bg-gradient-to-b from-black to-gray-950">

        <div className="max-w-7xl mx-auto px-5 sm:px-6">

          <div className="text-center mb-14">

            <p className="text-red-500 font-semibold text-sm uppercase tracking-[0.2em] mb-3">
              What Drives Me
            </p>

            <h2 className="font-display text-4xl md:text-5xl text-white">
              My Core Values
            </h2>

          </div>


          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {values.map((value) => {

              const Icon = value.icon;

              return (

                <div
                  key={value.title}
                  className="card-gradient rounded-2xl p-8 text-center group hover:-translate-y-1 transition-all duration-300"
                >

                  <div className="w-14 h-14 rounded-xl bg-red-600/10 border border-red-600/20 flex items-center justify-center mx-auto mb-6 group-hover:bg-red-600 group-hover:border-red-600 transition-all">

                    <Icon className="w-7 h-7 text-red-500 group-hover:text-white transition-colors" />

                  </div>

                  <h3 className="font-display text-lg text-white mb-3">
                    {value.title}
                  </h3>

                  <p className="text-sm text-gray-400 leading-relaxed">
                    {value.desc}
                  </p>

                </div>

              );

            })}

          </div>

        </div>

      </section>


      {/* =====================================================
          DEVELOPER PROFILE
      ===================================================== */}
      <section className="py-20 md:py-24 bg-black">

        <div className="max-w-6xl mx-auto px-5 sm:px-6">

          <div className="card-gradient rounded-3xl p-7 md:p-12">

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">

              {/* Text */}
              <div>

                <div className="flex items-center gap-3 mb-5">

                  <div className="w-12 h-12 rounded-xl bg-red-600/10 flex items-center justify-center">
                    <BriefcaseBusiness className="w-6 h-6 text-red-500" />
                  </div>

                  <span className="text-red-500 uppercase tracking-[0.15em] text-xs sm:text-sm font-semibold">
                    Developer & Problem Solver
                  </span>

                </div>

                <h2 className="font-display text-3xl md:text-4xl text-white mb-5">
                  Hi, I'm Shantanu Bhora.
                </h2>

                <p className="text-gray-400 leading-relaxed mb-5">
                  I am a webdeveloper and coder who enjoys building products
                  from the ground up. I work across frontend and backend
                  development to create complete digital experiences.
                </p>

                <p className="text-gray-400 leading-relaxed">
                  My goal isn't simply to deliver code. It's to understand what
                  a business is trying to achieve and build technology that
                  actually helps it achieve that goal.
                </p>

              </div>


              {/* Feature Cards */}
              <div className="grid grid-cols-2 gap-4">

                <div className="bg-black/60 border border-red-600/10 rounded-2xl p-5 md:p-6 hover:border-red-600/30 transition-all">

                  <Code className="w-7 h-7 text-red-500 mb-4" />

                  <h3 className="text-white font-semibold mb-2">
                    Development
                  </h3>

                  <p className="text-gray-500 text-sm leading-relaxed">
                    Modern websites & webapplications
                  </p>

                </div>


                <div className="bg-black/60 border border-red-600/10 rounded-2xl p-5 md:p-6 hover:border-red-600/30 transition-all">

                  <Brain className="w-7 h-7 text-red-500 mb-4" />

                  <h3 className="text-white font-semibold mb-2">
                    Problem Solving
                  </h3>

                  <p className="text-gray-500 text-sm leading-relaxed">
                    Practical technology for real problems
                  </p>

                </div>


                <div className="bg-black/60 border border-red-600/10 rounded-2xl p-5 md:p-6 hover:border-red-600/30 transition-all">

                  <Rocket className="w-7 h-7 text-red-500 mb-4" />

                  <h3 className="text-white font-semibold mb-2">
                    Innovation
                  </h3>

                  <p className="text-gray-500 text-sm leading-relaxed">
                    Automation, AI & modern technology
                  </p>

                </div>


                <div className="bg-black/60 border border-red-600/10 rounded-2xl p-5 md:p-6 hover:border-red-600/30 transition-all">

                  <Heart className="w-7 h-7 text-red-500 mb-4" />

                  <h3 className="text-white font-semibold mb-2">
                    Business Focus
                  </h3>

                  <p className="text-gray-500 text-sm leading-relaxed">
                    Technology designed around your goals
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =====================================================
          STATS
      ===================================================== */}
      <section className="py-16 bg-black border-y border-red-600/10">

        <div className="max-w-6xl mx-auto px-5 sm:px-6">

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

            {stats.map((stat) => {

              const Icon = stat.icon;

              return (

                <div
                  key={stat.label}
                  className="text-center"
                >

                  <Icon className="w-8 h-8 text-red-500 mx-auto mb-3" />

                  <div className="font-display text-3xl md:text-4xl text-white mb-1">
                    {stat.value}
                  </div>

                  <div className="text-sm text-gray-400">
                    {stat.label}
                  </div>

                </div>

              );

            })}

          </div>

        </div>

      </section>


      {/* =====================================================
          CTA
      ===================================================== */}
      <section className="relative py-24 bg-black">

        <div className="absolute inset-0 bg-red-600/[0.02] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-5 sm:px-6 text-center relative">

          <p className="text-red-500 font-semibold text-sm uppercase tracking-[0.2em] mb-4">
            Have A Business Problem?
          </p>

          <h2 className="font-display text-4xl md:text-5xl text-white mb-6">

            Let's Build Something

            <span className="text-red-500 text-glow-red">
              {' '}Useful
            </span>

          </h2>

          <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
            Have an idea, a business challenge or a process that needs
            improvement? Let's discuss how technology can turn it into a
            practical solution.
          </p>

          <Link
            to="/contact"
            className="btn-primary px-10 py-4 rounded-lg inline-flex items-center gap-2 text-lg font-semibold"
          >
            Let's Talk
            <ArrowRight className="w-5 h-5" />
          </Link>

        </div>

      </section>

    </div>
  );
}