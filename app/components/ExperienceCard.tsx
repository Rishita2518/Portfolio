'use client';

import React from 'react';

interface ExperienceCardProps {
  title: string;
  subtitle: string;
  date: string;
  description: string[];
  techStack?: string;
}

export default function ExperienceCard({ title, subtitle, date, description, techStack }: ExperienceCardProps) {
  return (
    <div className="group relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-8 transform transition-all duration-500 hover:scale-105 hover:shadow-2xl border border-pink-100 overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#F57799]/10 to-[#FB9B8F]/10 rounded-bl-full transform translate-x-16 -translate-y-16 group-hover:translate-x-8 group-hover:-translate-y-8 transition-transform duration-500"></div>
      <div className="relative z-10">
        <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6 gap-2">
          <div className="flex-1">
            <h3 className="text-2xl font-display font-bold text-gray-800 group-hover:text-[#F57799] transition-colors duration-300">{title}</h3>
            <p className="text-lg text-gray-600 mt-1">{subtitle}</p>
          </div>
          <span className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-[#F57799]/10 to-[#FB9B8F]/10 text-[#F57799] font-semibold text-sm">{date}</span>
        </div>
        <ul className="space-y-3 mb-6">
          {description.map((item, index) => (
            <li key={index} className="flex items-start text-gray-600 leading-relaxed">
              <svg className="w-6 h-6 text-[#F57799] mr-3 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>{item}</span>
            </li>
          ))}
        </ul>
        {techStack && (
          <div className="pt-4 border-t border-gray-200">
            <p className="text-sm text-gray-500">
              <span className="font-semibold text-[#F57799]">Tech Stack:</span> {techStack}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
