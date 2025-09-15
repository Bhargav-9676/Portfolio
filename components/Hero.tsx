import React from 'react';
import { PERSONAL_INFO } from '../constants';
import { GithubIcon, LinkedinIcon, KaggleIcon } from './Icons';

const Hero: React.FC = () => {
    const handleScrollToProjects = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
    };

  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-center bg-slate-900 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-slate-800 -z-1"></div>
      <div className="absolute top-0 left-0 w-full h-full opacity-30 z-0">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-teal-500 rounded-full mix-blend-screen filter blur-xl opacity-50 animate-blob"></div>
          <div className="absolute top-1/2 right-1/4 w-64 h-64 bg-cyan-500 rounded-full mix-blend-screen filter blur-xl opacity-50 animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-1/4 left-1/2 w-64 h-64 bg-sky-500 rounded-full mix-blend-screen filter blur-xl opacity-50 animate-blob animation-delay-4000"></div>
      </div>
      <div className="relative z-10 p-4 animate-fade-in-up">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-4">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-400 to-cyan-500">{PERSONAL_INFO.name}</span>
        </h1>
        <p className="text-xl md:text-2xl text-slate-300 font-medium mb-2">{PERSONAL_INFO.tagline}</p>
        <p className="max-w-2xl mx-auto text-slate-400 mb-8">{PERSONAL_INFO.bio}</p>
        <div className="flex justify-center items-center space-x-6 mb-8">
          <a href={PERSONAL_INFO.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-teal-400 transition-colors">
            <LinkedinIcon className="w-8 h-8" />
          </a>
          <a href={PERSONAL_INFO.socials.github} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-white transition-colors">
            <GithubIcon className="w-8 h-8" />
          </a>
          <a href={PERSONAL_INFO.socials.kaggle} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-cyan-400 transition-colors">
            <KaggleIcon className="w-8 h-8" />
          </a>
        </div>
        <a 
          href="#projects" 
          onClick={handleScrollToProjects}
          className="inline-block bg-teal-500 text-white font-bold py-3 px-8 rounded-full hover:bg-teal-600 transition-transform transform hover:scale-105 shadow-lg shadow-teal-500/20"
        >
          View My Work
        </a>
      </div>
    </section>
  );
};

export default Hero;