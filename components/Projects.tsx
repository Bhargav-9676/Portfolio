import React from 'react';
import Section from './Section';
import { PROJECTS } from '../constants';
import type { Project } from '../types';
import { GithubIcon } from './Icons';

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => (
  <div className="bg-slate-800 rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 group border border-slate-700 flex flex-col">
    <img src={project.imageUrl} alt={project.title} className="w-full h-56 object-cover" />
    <div className="p-6 flex flex-col flex-grow">
      <h3 className="text-xl font-bold mb-2 text-slate-100">{project.title}</h3>
      <p className="text-slate-400 mb-4 flex-grow">{project.description}</p>
      <div className="mt-auto">
        <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map(tag => (
            <span key={tag} className="bg-slate-700 text-teal-300 text-xs font-semibold px-2.5 py-1 rounded-full">{tag}</span>
            ))}
        </div>
        {project.githubUrl && (
            <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-slate-300 hover:text-teal-400 font-semibold transition-colors group border border-slate-600 hover:border-teal-500 px-4 py-2 rounded-lg"
            aria-label={`View source code for ${project.title}`}
            >
            <GithubIcon className="w-5 h-5" />
            <span>View Source</span>
            </a>
        )}
      </div>
    </div>
  </div>
);

const Projects: React.FC = () => {
  return (
    <Section id="projects" title="Projects" className="bg-slate-800">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {PROJECTS.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </Section>
  );
};

export default Projects;