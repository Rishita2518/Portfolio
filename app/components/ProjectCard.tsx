'use client';

import React from 'react';

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  link: string;
}

export default function ProjectCard({ title, description, image, link }: ProjectCardProps) {
  return (
    <div className="group relative bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all duration-500 hover:scale-105 hover:shadow-2xl min-h-[450px] flex flex-col border border-pink-100">
      <div className="absolute inset-0 bg-gradient-to-br from-[#F57799]/0 to-[#FB9B8F]/0 group-hover:from-[#F57799]/10 group-hover:to-[#FB9B8F]/10 transition-all duration-500 pointer-events-none"></div>
      <div className="relative overflow-hidden h-56">
        <img src={image} alt={title} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      <div className="p-6 flex flex-col flex-grow relative z-10">
        <h3 className="text-2xl font-display font-bold text-gray-800 mb-3 group-hover:text-[#F57799] transition-colors duration-300">{title}</h3>
        <p className="text-gray-600 mb-6 flex-grow leading-relaxed">{description}</p>
        <a
          href={link}
          className="inline-flex items-center justify-center bg-gradient-to-r from-[#F57799] to-[#FB9B8F] text-white px-6 py-3 rounded-full hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 font-semibold mt-auto group-hover:shadow-pink-300/50"
        >
          View Project
          <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
      </div>
    </div>
  );
}
