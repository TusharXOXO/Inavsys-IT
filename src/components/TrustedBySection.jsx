import { Building2 } from 'lucide-react';

const TrustedBySection = () => {
  const partners = [
    { name: 'AWS', color: 'from-orange-500 to-yellow-500' },
    { name: 'Google Cloud', color: 'from-blue-500 to-cyan-500' },
    { name: 'IBM', color: 'from-blue-600 to-blue-700' },
    { name: 'Oracle', color: 'from-red-600 to-red-700' },
    { name: 'Salesforce', color: 'from-cyan-500 to-blue-600' },
    { name: 'SAP', color: 'from-blue-400 to-blue-600' }
  ];

  const stats = [
    { value: '98%', label: 'Client Satisfaction' },
    { value: '24/7', label: 'Support Available' },
    { value: '100+', label: 'Enterprise Clients' },
    { value: '50+', label: 'Countries Served' }
  ];

  return (
    <div className="bg-slate-900 text-white py-20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-4">Trusted by Industry Leaders</h2>
          <p className="text-gray-400 text-lg">
            We collaborate with the world's leading technology companies to deliver exceptional solutions
          </p>
        </div>

        {/* Partner Logos */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-20">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-6 hover:border-slate-600 transition-all duration-300 flex flex-col items-center justify-center h-32 group hover:scale-105"
            >
              <div className={`w-12 h-12 bg-gradient-to-br ${partner.color} rounded-xl flex items-center justify-center mb-3 group-hover:rotate-6 transition-transform`}>
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <span className="text-sm font-medium text-gray-300">{partner.name}</span>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8 text-center hover:border-blue-500/50 transition-all duration-300 hover:scale-105"
            >
              <div className="text-4xl font-bold text-blue-400 mb-2">{stat.value}</div>
              <div className="text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrustedBySection;