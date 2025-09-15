import React from 'react';
import Section from './Section';
import { EDUCATION } from '../constants';
import { TimelineItem } from './TimelineItem';
import { AcademicCapIcon } from './Icons';

const Education: React.FC = () => {
  return (
    <Section id="education" title="Education" className="bg-slate-800">
      <div className="relative max-w-3xl mx-auto">
        <div className="absolute left-1/2 -translate-x-1/2 w-1 h-full bg-slate-700"></div>
        {EDUCATION.map((event, index) => (
          <TimelineItem 
            key={event.title} 
            event={event} 
            index={index}
            icon={<AcademicCapIcon className="w-6 h-6 text-white"/>}
          />
        ))}
      </div>
    </Section>
  );
};

export default Education;