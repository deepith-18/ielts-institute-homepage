
import React from 'react';
import { Award, Users, Brain, TrendingUp } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: <Users className="w-12 h-12 text-blue-600" />,
      title: "Expert Speaking Practice",
      description: "One-on-one sessions with certified IELTS trainers to boost your speaking confidence and fluency."
    },
    {
      icon: <Brain className="w-12 h-12 text-purple-600" />,
      title: "AI Band Score Predictor",
      description: "Advanced AI technology analyzes your performance and predicts your IELTS band score accurately."
    },
    {
      icon: <Award className="w-12 h-12 text-emerald-600" />,
      title: "Full-Length Mock Tests",
      description: "Simulate real exam conditions with our comprehensive mock tests and detailed performance analytics."
    },
    {
      icon: <TrendingUp className="w-12 h-12 text-orange-600" />,
      title: "Personalized Learning Path",
      description: "Customized study plans tailored to your current level and target band score goals."
    }
  ];

  return (
    <section id="features" className="bg-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-5xl font-bold text-gray-900 mb-4">
            Why Choose <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">EliteIELTS</span>?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Experience cutting-edge technology combined with expert guidance for guaranteed success
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition border border-gray-100"
            >
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 w-20 h-20 rounded-2xl flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}