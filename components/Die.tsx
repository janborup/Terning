import React from 'react';
import type { DieProps } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

export const Die: React.FC<DieProps> = ({ result, color, isRolling, onClick }) => {
    const { t } = useLanguage();

    const dieFaceClass = `
        w-40 h-40 sm:w-48 sm:h-48 rounded-3xl flex items-center justify-center 
        transition-all duration-300 shadow-2xl transform
        ${color.class}
        ${!isRolling ? 'cursor-pointer hover:scale-105' : 'cursor-default'}
    `;

    const numberClass = `
        font-extrabold select-none transition-all duration-100
        ${color.text}
        ${isRolling ? 'opacity-75 text-5xl sm:text-6xl blur-[2px]' : 'opacity-100 text-6xl sm:text-7xl blur-0'}
    `;
    
    // Use the result as a key to ensure React re-renders the element, helping with animation consistency.
    const animationKey = `${isRolling}-${result}`;

    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
        if (event.key === 'Enter' || event.key === ' ') {
            if (!isRolling) {
                onClick();
            }
        }
    };

    return (
        <div 
            key={animationKey} 
            className={`${dieFaceClass} ${isRolling ? 'animate-roll' : ''}`}
            onClick={!isRolling ? onClick : undefined}
            onKeyDown={handleKeyDown}
            role="button"
            aria-label={t('rollAriaLabel')}
            tabIndex={isRolling ? -1 : 0}
        >
            <span className={numberClass}>
                {result}
            </span>
        </div>
    );
};
