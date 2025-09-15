import React from 'react';
import Section from './Section';
import { CERTIFICATIONS } from '../constants';
import { BadgeCheckIcon } from './Icons';

const Certifications: React.FC = () => {
  return (
    <Section id="certifications" title="Certifications">
      <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-1 gap-8">
        {CERTIFICATIONS.map((cert) => (
          <div key={cert.name} className="flex items-start bg-slate-800 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow border border-slate-700">
            <div className="flex-shrink-0 mr-5 mt-1">
                <BadgeCheckIcon className="w-8 h-8 text-teal-400" />
            </div>
            <div className="flex-grow">
                <h3 className="font-bold text-xl text-slate-100">{cert.name}</h3>
                <p className="text-slate-400 font-semibold">{cert.issuer}</p>
                <p className="text-sm text-slate-500 mt-1">{cert.period}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                    {cert.skills.map(skill => (
                        <span key={skill} className="bg-slate-700 text-teal-300 text-xs font-semibold px-2.5 py-1 rounded-full">{skill}</span>
                    ))}
                </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Certifications;