import React, { useState } from 'react';
import Section from './Section';
import { ACHIEVEMENTS, PERSONAL_INFO } from '../constants';
import type { Achievement } from '../types';
import { LinkedinIcon } from './Icons';

const AchievementCard: React.FC<{ achievement: Achievement }> = ({ achievement }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFlip = () => {
    if (achievement.postUrl) {
      setIsFlipped(!isFlipped);
    }
  };

  return (
    <div className="w-full max-w-2xl h-[22rem] [perspective:1000px]">
      <div
        className={`relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] ${isFlipped ? '[transform:rotateY(180deg)]' : ''}`}
      >
        {/* Front Face */}
        <div className="absolute w-full h-full [backface-visibility:hidden] p-8 rounded-lg bg-gradient-to-r from-teal-500 to-cyan-600 text-white text-center shadow-2xl shadow-teal-500/20 flex flex-col justify-center items-center">
          <div className="text-6xl mb-4">{achievement.icon}</div>
          <h3 className="text-3xl font-bold">{achievement.title}</h3>
          <p className="text-lg opacity-90 mt-1 mb-6">{achievement.issuer}</p>
          {achievement.postUrl && (
            <button
              onClick={handleFlip}
              className="mt-4 bg-white/20 backdrop-blur-sm text-white font-bold py-2 px-6 rounded-full hover:bg-white/30 transition-colors"
            >
              View Post
            </button>
          )}
        </div>

        {/* Back Face (Custom LinkedIn Post) */}
        <div className="absolute w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] bg-slate-800 rounded-lg shadow-2xl shadow-teal-500/20 p-6 flex flex-col items-start justify-between border-2 border-slate-700">
          <div>
            <div className="flex items-center mb-4">
              <img src={PERSONAL_INFO.profileImage} alt={PERSONAL_INFO.name} className="w-12 h-12 rounded-full mr-3 border-2 border-slate-600" />
              <div>
                <h4 className="font-bold text-slate-100">{PERSONAL_INFO.name}</h4>
                <p className="text-xs text-slate-400">Data Science Enthusiast</p>
              </div>
            </div>
            <div className="text-sm text-slate-300 space-y-3 max-h-48 overflow-y-auto">
              {achievement.postContent?.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
            </div>
          </div>

          <div className="w-full mt-4 flex justify-between items-center">
              <a
                href={achievement.postUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-sky-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-sky-700 transition-colors"
              >
                <LinkedinIcon className="w-5 h-5" />
                <span>View on LinkedIn</span>
              </a>
              <button
                onClick={handleFlip}
                className="bg-slate-700 text-white font-bold py-2 px-6 rounded-full hover:bg-slate-600 transition-colors"
              >
                Back
              </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const Achievements: React.FC = () => {
  return (
    <Section id="achievements" title="Achievements" className="bg-slate-800">
      <div className="flex justify-center">
        {ACHIEVEMENTS.map((ach) => (
          <AchievementCard key={ach.title} achievement={ach} />
        ))}
      </div>
    </Section>
  );
};

export default Achievements;