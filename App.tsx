import React, { useState, useCallback } from 'react';
import { Controls } from './components/Controls';
import { Die } from './components/Die';
import { DIE_COLORS, DIE_SIDES } from './constants';
import type { DieColor } from './constants';
import { useLanguage } from './contexts/LanguageContext';
import { LanguageSwitcher } from './components/LanguageSwitcher';

const DiceIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M4.75 3.75h14.5a1 1 0 011 1v14.5a1 1 0 01-1 1H4.75a1 1 0 01-1-1V4.75a1 1 0 011-1z" />
    </svg>
);


const App: React.FC = () => {
    const { t } = useLanguage();
    const [sides, setSides] = useState<number>(DIE_SIDES[1]);
    const [color, setColor] = useState<DieColor>(DIE_COLORS[0]);
    const [result, setResult] = useState<number>(1);
    const [isRolling, setIsRolling] = useState<boolean>(false);

    const handleRoll = useCallback(() => {
        if (isRolling) return;

        setIsRolling(true);

        const intervalId = setInterval(() => {
            setResult(Math.floor(Math.random() * sides) + 1);
        }, 60);

        setTimeout(() => {
            clearInterval(intervalId);
            const finalResult = Math.floor(Math.random() * sides) + 1;
            setResult(finalResult);
            setIsRolling(false);
        }, 1000); 
    }, [isRolling, sides]);

    return (
        <main className="min-h-screen w-full bg-slate-900 text-white flex flex-col items-center justify-center p-4">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_rgba(45,55,72,0.5)_0,_rgba(15,23,42,1)_70%)] -z-10"></div>
            
            <header className="text-center mb-8 w-full max-w-4xl">
                <div className="flex justify-end mb-4">
                    <LanguageSwitcher />
                </div>
                <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">
                    {t('appTitle')}
                </h1>
                <p className="text-slate-400 mt-2">{t('appSubtitle')}</p>
            </header>
            
            <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16 w-full max-w-4xl">
                <div className="w-full lg:w-1/2">
                    <Controls
                        selectedSides={sides}
                        onSidesChange={setSides}
                        selectedColor={color}
                        onColorChange={setColor}
                        isRolling={isRolling}
                    />
                </div>

                <div className="w-full lg:w-1/2 flex flex-col items-center gap-8">
                    <Die result={result} color={color} isRolling={isRolling} onClick={handleRoll} />
                    <button
                        onClick={handleRoll}
                        disabled={isRolling}
                        className={`
                            flex items-center justify-center w-full max-w-xs px-8 py-4 text-xl font-bold text-white rounded-xl 
                            bg-gradient-to-r from-purple-600 to-indigo-600 
                            hover:from-purple-500 hover:to-indigo-500
                            focus:outline-none focus:ring-4 focus:ring-purple-300
                            transform transition-all duration-200 hover:scale-105
                            shadow-lg
                            ${isRolling ? 'opacity-50 cursor-not-allowed animate-pulse' : ''}
                        `}
                    >
                        <DiceIcon />
                        {isRolling ? t('rolling') : t('rollButton')}
                    </button>
                </div>
            </div>
            
            <footer className="mt-12 text-center text-slate-500 text-sm">
                <p>{t('footerText')}</p>
            </footer>
        </main>
    );
};

export default App;
