import React from 'react';
import { DIE_SIDES, DIE_COLORS } from '../constants';
import type { ControlsProps } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

const ControlSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="w-full">
        <h2 className="text-lg font-semibold text-slate-300 mb-3 text-center sm:text-left">{title}</h2>
        <div className="flex flex-wrap gap-3 justify-center sm:justify-start">
            {children}
        </div>
    </div>
);

export const Controls: React.FC<ControlsProps> = ({ selectedSides, onSidesChange, selectedColor, onColorChange, isRolling }) => {
    const { t } = useLanguage();
    return (
        <div className="w-full max-w-md mx-auto bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl shadow-lg flex flex-col gap-6">
            <ControlSection title={t('selectDieType')}>
                {DIE_SIDES.map(side => (
                    <button
                        key={side}
                        onClick={() => onSidesChange(side)}
                        disabled={isRolling}
                        className={`
                            px-4 py-2 font-bold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-indigo-400
                            ${selectedSides === side ? 'bg-indigo-600 text-white shadow-md' : 'bg-slate-700 text-slate-200 hover:bg-slate-600'}
                            ${isRolling ? 'cursor-not-allowed opacity-50' : ''}
                        `}
                    >
                        D{side}
                    </button>
                ))}
            </ControlSection>

            <ControlSection title={t('selectColor')}>
                {DIE_COLORS.map(color => (
                    <button
                        key={color.name}
                        aria-label={`Select ${color.name} color`}
                        onClick={() => onColorChange(color)}
                        disabled={isRolling}
                        className={`
                            w-10 h-10 rounded-full transition-all duration-200 transform hover:scale-110
                            ${color.class} 
                            ${selectedColor.name === color.name ? 'ring-4 ring-offset-4 ring-offset-slate-800 ring-indigo-400' : 'ring-2 ring-transparent'}
                            ${isRolling ? 'cursor-not-allowed opacity-50' : ''}
                        `}
                    />
                ))}
            </ControlSection>
        </div>
    );
};
