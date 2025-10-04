import React from 'react';
import { Award, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-gradient-to-br from-gray-900 to-gray-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-2 rounded-lg">
                <Award className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold">EliteIELTS</h3>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Your trusted partner for IELTS success with AI-powered learning.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-lg">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-blue-400 transition">About Us</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Courses</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Pricing</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Blog</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-lg">Resources</h4>
           <ul className="space-y-2 text-gray-400">
  <li><a href="#home" className="hover:text-blue-400 transition">About Us</a></li>
  <li><a href="#features" className="hover:text-blue-400 transition">Courses</a></li>
  <li><a href="#home" className="hover:text-blue-400 transition">Pricing</a></li>
  <li><a href="#home" className="hover:text-blue-400 transition">Blog</a></li>
</ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-lg">Contact Us</h4>
            <ul className="space-y-3 text-gray-400">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>info@eliteielts.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1" />
                <span>123 Education Street, Learning Hub, Mumbai 400001</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>&copy; 2025 EliteIELTS. All rights reserved. Designed with ❤️ for IELTS aspirants.</p>
        </div>
      </div>
    </footer>
  );
}