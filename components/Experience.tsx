import React from 'react';
import Section from './Section';
import { EXPERIENCE } from '../constants';
import { TimelineItem } from './TimelineItem';
import { BriefcaseIcon } from './Icons';

const Experience: React.FC = () => {
  return (
    <Section id="experience" title="Experience">
      <div className="relative max-w-3xl mx-auto">
        <div className="absolute left-1/2 -translate-x-1/2 w-1 h-full bg-slate-700"></div>
        {EXPERIENCE.map((event, index) => (
          <TimelineItem 
            key={event.title} 
            event={event} 
            index={index}
            icon={<BriefcaseIcon className="w-6 h-6 text-white"/>}
          />
        ))}
      </div>
    </Section>
  );
};

export default Experience;