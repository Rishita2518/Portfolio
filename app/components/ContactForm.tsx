'use client';

import { useState } from 'react';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // For now, just log the data. In a real app, you'd send to a backend.
    console.log('Form submitted:', formData);
    alert('Thank you for your message! I will get back to you soon.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <form onSubmit={handleSubmit} className="group bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-10 max-w-lg w-full border border-white/20 transform hover:scale-[1.02] transition-all duration-300">
      <div className="mb-6">
        <label htmlFor="name" className="block text-gray-700 font-semibold mb-3 text-lg">Name</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full px-5 py-3 border-2  border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F57799] focus:border-transparent transition-all duration-300 bg-gray-50 text-gray-600 hover:bg-white"
          placeholder="Your beautiful name"
        />
      </div>
      <div className="mb-6">
        <label htmlFor="email" className="block text-gray-700 font-semibold mb-3 text-lg">Email</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F57799] focus:border-transparent transition-all duration-300 bg-gray-50 text-gray-600 hover:bg-white"
          placeholder="your.email@example.com"
        />
      </div>
      <div className="mb-8">
        <label htmlFor="message" className="block text-gray-700 font-semibold mb-3 text-lg">Message</label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          required
          rows={5}
          className="w-full px-5 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#F57799] focus:border-transparent transition-all duration-300 resize-none bg-gray-50 text-gray-600 hover:bg-white"
          placeholder="Tell me about your ideas..."
        />
      </div>
      <button
        type="submit"
        className="w-full bg-gradient-to-r from-[#F57799] to-[#FB9B8F] text-white py-4 px-6 rounded-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 font-bold text-lg hover:shadow-pink-300/50"
      >
        Send Message 
      </button>
    </form>
  );
}
