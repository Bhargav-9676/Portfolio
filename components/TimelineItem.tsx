import React from 'react';
import type { TimelineEvent } from '../types';

interface TimelineItemProps {
    event: TimelineEvent;
    index: number;
    icon: React.ReactNode;
}

export const TimelineItem: React.FC<TimelineItemProps> = ({ event, index, icon }) => {
    const isOdd = index % 2 !== 0;
    const itemAlignment = isOdd ? 'md:text-right' : 'md:text-left';
    const contentAlignment = isOdd ? 'md:flex-row-reverse' : 'md:flex-row';
    const contentPosition = isOdd ? 'md:pr-16' : 'md:pl-16';

    return (
        <div className={`relative flex items-center w-full mb-8 ${contentAlignment}`}>
            <div className="hidden md:block w-1/2"></div>
            <div className="hidden md:block relative">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-teal-500 rounded-full flex items-center justify-center text-white shadow-md shadow-teal-500/30">
                   {icon}
                </div>
            </div>
            <div className={`w-full md:w-1/2 bg-slate-800 p-6 rounded-lg shadow-md border border-slate-700 ${itemAlignment} ${contentPosition}`}>
                <p className="text-xs font-semibold text-teal-400 uppercase">{event.period}</p>
                <h3 className="text-xl font-bold text-slate-100 mt-1">{event.title}</h3>
                <p className="text-md font-semibold text-slate-300">{event.institution}</p>
                {event.grade && <p className="text-sm font-medium text-slate-400 mt-1">{event.grade}</p>}
                <p className="text-slate-400 mt-2">{event.description}</p>
            </div>
        </div>
    );
};