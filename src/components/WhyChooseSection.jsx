import { Code, Cloud, Shield, Cpu, Zap, Users } from 'lucide-react';

const WhyChooseSection = () => {
  const services = [
    {
      icon: Code,
      title: 'Custom Software Development',
      description:
        'Tailored solutions built with cutting-edge technologies to match your unique business requirements.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Cloud,
      title: 'Cloud Solutions',
      description: 'Seamless migration and management of cloud infrastructure for scalability and performance.',
      color: 'from-cyan-500 to-cyan-600'
    },
    {
      icon: Shield,
      title: 'Cybersecurity',
      description: 'Advanced security protocols and monitoring to protect your digital assets and data.',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Cpu,
      title: 'IT Consulting',
      description: 'Strategic technology guidance to optimize operations and drive digital transformation.',
      color: 'from-blue-600 to-indigo-600'
    },
    {
      icon: Zap,
      title: 'Process Automation',
      description: 'Intelligent automation solutions to streamline workflows and increase efficiency.',
      color: 'from-orange-500 to-orange-600'
    },
    {
      icon: Users,
      title: 'Dedicated Support',
      description: '24/7 expert support team ready to assist with any technical challenges you face.',
      color: 'from-pink-500 to-pink-600'
    }
  ];

  return (
    <section className="container mx-auto px-6 py-12">
      <div className="text-center">
        <h3 className="text-sm text-indigo-400 font-semibold">Our Expertise</h3>
        <h2 className="text-3xl font-bold mt-2">Why Choose Inavsys?</h2>
        <p className="text-slate-400 mt-3 max-w-2xl mx-auto">
          We combine technical excellence with business insight to deliver solutions that drive
          real results.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service, index) => {
          const IconComponent = service.icon;
          return (
            <div key={index} className="bg-slate-800 border border-slate-700 rounded-lg shadow-sm p-6 flex gap-4 items-start">
              <div className={`p-3 rounded-md text-white bg-gradient-to-br ${service.color}`}>
                <IconComponent className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-semibold">{service.title}</h4>
                <p className="text-sm text-slate-400 mt-1">{service.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default WhyChooseSection;