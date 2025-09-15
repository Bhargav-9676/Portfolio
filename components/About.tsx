import React from 'react';
import Section from './Section';
import { PERSONAL_INFO } from '../constants';

const About: React.FC = () => {
  return (
    <Section id="about" title="About Me" className="bg-slate-800">
      <div className="flex flex-col md:flex-row items-center gap-12">
        <div className="md:w-1/3 flex justify-center">
            <img src={PERSONAL_INFO.profileImage} alt={PERSONAL_INFO.name} className="rounded-full w-64 h-64 md:w-80 md:h-80 object-cover shadow-lg border-4 border-slate-700"/>
        </div>
        <div className="md:w-2/3 text-lg text-slate-300 leading-relaxed">
            <p>{PERSONAL_INFO.about}</p>
        </div>
      </div>
    </Section>
  );
};

export default About;