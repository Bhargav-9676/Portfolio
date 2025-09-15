import React from 'react';
import Section from './Section';
import { SKILLS } from '../constants';

const Skills: React.FC = () => {
  return (
    <Section id="skills" title="Technical Skills" className="bg-slate-900">
      <div className="max-w-4xl mx-auto space-y-12">
        {SKILLS.map((category) => (
          <div key={category.title}>
            <h3 className="text-2xl font-semibold text-slate-200 mb-6 text-center md:text-left">{category.title}</h3>
            <div className="flex flex-wrap justify-center md:justify-start gap-4">
              {category.skills.map((skill) => {
                const IconComponent = skill.icon;
                return (
                  <div
                    key={skill.name}
                    className="flex items-center gap-3 bg-slate-800 border border-slate-700 rounded-full px-5 py-3 transition-all duration-300 hover:bg-teal-500/20 hover:border-teal-400 transform hover:scale-105 group cursor-pointer"
                  >
                    <IconComponent className="w-6 h-6 text-teal-300 transition-colors group-hover:text-teal-200" />
                    <span className="font-medium text-slate-300 transition-colors group-hover:text-slate-100">{skill.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Skills;