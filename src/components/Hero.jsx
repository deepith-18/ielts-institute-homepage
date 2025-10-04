import React from 'react';
import { ChevronRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
            🎯 Achieve Your Dream Band Score
          </div>
          <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
            Master IELTS with{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              AI-Powered Learning
            </span>
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Join thousands of successful students who achieved their target scores with our expert-led training, personalized AI feedback, and comprehensive mock tests.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
          <button 
  onClick={() => alert('Thank you for your interest! This is a demo project. In production, this would open an enrollment form.')}
  className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:shadow-2xl transform hover:scale-105 transition flex items-center justify-center"
>
  Start Free Trial
  <ChevronRight className="w-5 h-5 ml-2" />
</button>
          </div>
          <div className="flex items-center gap-8 pt-4">
            <div>
              <p className="text-3xl font-bold text-gray-900">5000+</p>
              <p className="text-gray-600">Students Trained</p>
            </div>
            <div className="h-12 w-px bg-gray-300"></div>
            <div>
              <p className="text-3xl font-bold text-gray-900">8.5</p>
              <p className="text-gray-600">Average Band Score</p>
            </div>
            <div className="h-12 w-px bg-gray-300"></div>
            <div>
              <p className="text-3xl font-bold text-gray-900">98%</p>
              <p className="text-gray-600">Success Rate</p>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-400 rounded-3xl transform rotate-3"></div>
          <div className="relative bg-gradient-to-br from-blue-500 to-purple-500 rounded-3xl p-8 shadow-2xl">
            <div className="bg-white rounded-2xl p-8">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                      AI
                    </div>
                    <div>
                      <p className="font-semibold">Live Session</p>
                      <p className="text-sm text-gray-500">Speaking Module</p>
                    </div>
                  </div>
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                </div>
                <div className="space-y-3">
                  <div className="bg-gray-100 rounded-lg p-4">
                    <p className="text-sm text-gray-600 mb-2">Pronunciation Score</p>
<div className="flex items-center gap-2">
<div className="flex-1 bg-gray-200 rounded-full h-2">
<div className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full" style={{width: '85%'}}></div>
</div>
<span className="text-sm font-bold">8.5</span>
</div>
</div>
<div className="bg-gray-100 rounded-lg p-4">
<p className="text-sm text-gray-600 mb-2">Fluency & Coherence</p>
<div className="flex items-center gap-2">
<div className="flex-1 bg-gray-200 rounded-full h-2">
<div className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full" style={{width: '90%'}}></div>
</div>
<span className="text-sm font-bold">9.0</span>
</div>
</div>
<div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 border-2 border-green-200">
<p className="text-sm font-semibold text-green-800">🎉 Predicted Band Score: 8.5</p>
</div>
</div>
</div>
</div>
</div>
</div>
</div>
</section>
);
}