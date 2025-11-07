import { Link } from 'react-router-dom';

const Home = () => {
  const features = [
    {
      icon: '🔍',
      title: 'Disease Prediction',
      description: 'Get AI-powered disease predictions based on your symptoms using our trained ML model.',
      link: '/disease-prediction',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: '📊',
      title: 'BMI Calculator',
      description: 'Calculate your Body Mass Index and receive personalized suggestions for healthy weight management.',
      link: '/bmi-calculator',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: '📄',
      title: 'Report Analysis',
      description: 'Upload medical reports and get automatic analysis with insights on abnormalities and key parameters.',
      link: '/report-analysis',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: '⏰',
      title: 'Medication Reminders',
      description: 'Set smart reminders for your medications and never miss a dose again.',
      link: '/reminders',
      color: 'from-orange-500 to-orange-600',
    },
  ];

  return (
    <div className="space-y-6 sm:space-y-8 lg:space-y-12">
      {/* Hero Section */}
      <section className="text-center space-y-4 sm:space-y-6 py-6 sm:py-8 lg:py-12">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900">
          Your AI-Powered
          <span className="text-brand-600 block">Health Assistant</span>
        </h1>
        <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto px-4">
          Monitor and manage your health effectively with intelligent disease prediction, 
          BMI tracking, report analysis, and medication reminders—all in one platform.
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <Link
            to="/disease-prediction"
            className="px-8 py-3 bg-brand-600 text-white rounded-lg font-semibold hover:bg-brand-700 transition-colors shadow-lg hover:shadow-xl"
          >
            Get Started
          </Link>
          <Link
            to="/bmi-calculator"
            className="px-8 py-3 bg-white text-brand-600 rounded-lg font-semibold border-2 border-brand-600 hover:bg-brand-50 transition-colors"
          >
            Calculate BMI
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section>
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6 sm:mb-8 lg:mb-12 text-gray-900">
          Comprehensive Health Management
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <Link
              key={index}
              to={feature.link}
              className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border border-gray-200 hover:border-brand-300"
            >
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-brand-600 transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
              <div className="mt-4 text-brand-600 font-medium group-hover:translate-x-2 transition-transform inline-flex items-center">
                Explore
                <svg className="w-5 h-5 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-white rounded-xl sm:rounded-2xl shadow-lg p-6 sm:p-8 lg:p-12">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6 sm:mb-8 text-gray-900">
          Why Choose Health Advisor?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-20 h-20 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl">🤖</span>
            </div>
            <h3 className="text-xl font-semibold mb-2 text-gray-900">AI-Powered</h3>
            <p className="text-gray-600">
              Advanced machine learning models for accurate predictions and insights.
            </p>
          </div>
          <div className="text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl">🔗</span>
            </div>
            <h3 className="text-xl font-semibold mb-2 text-gray-900">Integrated Platform</h3>
            <p className="text-gray-600">
              All health management tools in one place—no need for multiple apps.
            </p>
          </div>
          <div className="text-center">
            <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl">⚡</span>
            </div>
            <h3 className="text-xl font-semibold mb-2 text-gray-900">Smart Automation</h3>
            <p className="text-gray-600">
              Automated reminders and intelligent analysis for proactive health management.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-brand-600 to-brand-700 rounded-xl sm:rounded-2xl shadow-xl p-6 sm:p-8 lg:p-12 text-white text-center">
        <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">Ready to Take Control of Your Health?</h2>
        <p className="text-base sm:text-lg lg:text-xl mb-6 sm:mb-8 opacity-90">
          Start your journey towards better health today with our comprehensive health management platform.
        </p>
        <Link
          to="/disease-prediction"
          className="inline-block px-8 py-3 bg-white text-brand-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors shadow-lg"
        >
          Get Started Now
        </Link>
      </section>
    </div>
  );
};

export default Home;

