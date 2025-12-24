import { Target, Eye, Lightbulb, Award, Users, Rocket } from 'lucide-react';

const AboutSection = () => {
  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description:
        'To empower businesses through innovative technology solutions that drive growth and efficiency.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Eye,
      title: 'Our Vision',
      description: 'To be the global leader in IT consulting, recognized for excellence and innovation.',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Lightbulb,
      title: 'Our Values',
      description:
        'Excellence, integrity, innovation, and customer success guide everything we do.',
      color: 'from-cyan-500 to-cyan-600'
    }
  ];

  const achievements = [
    { icon: Rocket, value: '500+', label: 'Successful Projects' },
    { icon: Users, value: '200+', label: 'Happy Clients' },
    { icon: Users, value: '50+', label: 'Team Members' },
    { icon: Award, value: '15+', label: 'Industry Awards' }
  ];

  return (
    <section className="container mx-auto px-6 py-12">
      <div className="flex flex-col lg:flex-row items-center gap-10">
        {/* Left: Illustration / Image */}
        <div className="w-full lg:w-1/2 relative">
          <div className="rounded-2xl h-80 w-full bg-gradient-to-r from-indigo-500 to-pink-500 flex items-center justify-center">
            <div className="text-white text-xl font-semibold">Innovation in Action</div>
          </div>

          <div className="absolute -bottom-4 left-6 bg-slate-800 border border-slate-700 shadow-lg rounded-lg px-4 py-2 flex items-center gap-3">
            <div className="text-indigo-400 font-bold text-lg">15+</div>
            <div className="text-sm text-slate-300">Years Excellence</div>
          </div>
        </div>

        {/* Right: Content */}
        <div className="w-full lg:w-1/2">
          <h3 className="text-sm text-indigo-400 font-semibold">About Inavsys</h3>
          <h2 className="text-3xl font-bold mt-2">Leading the Future of Technology</h2>
          <p className="text-slate-400 mt-4">
            Founded in 2010, Inavsys IT Consultants has been at the forefront of digital
            transformation. We partner with businesses worldwide to harness the power of
            technology and drive innovation.
          </p>

          <p className="text-slate-400 mt-3">
            Our team of expert consultants, developers, and engineers work collaboratively to
            deliver solutions that not only meet today's challenges but anticipate tomorrow's
            opportunities.
          </p>

          {/* Values Cards */}
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <div key={index} className="flex items-start gap-4 bg-slate-800 border border-slate-700 shadow-sm rounded-lg p-4">
                  <div className={`p-3 rounded-md text-white bg-gradient-to-br ${value.color}`}>
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-semibold">{value.title}</h4>
                    <p className="text-sm text-slate-400">{value.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Achievements */}
          <div className="mt-6 flex flex-wrap gap-4">
            {achievements.map((item, index) => (
              <div key={index} className="flex-1 min-w-[120px] bg-slate-800/50 border border-slate-700 rounded-lg p-4 text-center">
                <div className="text-2xl font-bold">{item.value}</div>
                <div className="text-sm text-slate-400">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;