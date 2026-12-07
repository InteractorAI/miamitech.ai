'use client';

import { useRef, useState, type CSSProperties } from 'react';

const bulbs = Array.from({ length: 12 }, (_, index) => <span key={index} />);
const sparkles = Array.from({ length: 46 }, (_, index) => (
    <span
        key={index}
        style={{
            left: `${3 + ((index * 37) % 94)}%`,
            '--sparkle-size': `${4 + ((index * 7) % 10)}px`,
            '--sparkle-drift': `${((index * 11) % 19) - 9}vw`,
            '--sparkle-fall': `${78 + ((index * 13) % 23)}vh`,
            '--sparkle-delay': `${(index * 37) % 350}ms`,
            '--sparkle-duration': `${2600 + ((index * 83) % 750)}ms`,
        } as CSSProperties}
    />
));

function lightUp(bar: HTMLButtonElement, reduceMotion: boolean) {
    const strands = bar.querySelectorAll('.hanukkah-lights-string');
    strands.forEach((strand, strandIndex) => {
        const visibleBulbs = [...strand.children].filter((bulb) => bulb.getClientRects().length);
        if (strandIndex === 0) visibleBulbs.reverse();

        visibleBulbs.forEach((bulb, index) => {
            bulb.getAnimations().find((animation) => animation.id === 'hanukkah-wave')?.cancel();
            const glow = { filter: 'brightness(1.8)', opacity: 1 };
            const animation = bulb.animate(
                reduceMotion ? [glow, glow] : [{ filter: 'brightness(1)' }, glow, { filter: 'brightness(1)' }],
                { duration: reduceMotion ? 650 : 780, delay: reduceMotion ? 0 : index * 58, easing: 'ease-in-out' },
            );
            animation.id = 'hanukkah-wave';
        });
    });

    const greeting = bar.querySelector('.hanukkah-greeting');
    if (!greeting) return;
    greeting.getAnimations().find((animation) => animation.id === 'hanukkah-greeting')?.cancel();
    const glow = { backgroundColor: '#507bb180', boxShadow: '0 0 15px #83caff91' };
    const animation = greeting.animate(
        reduceMotion ? [glow, glow] : [{}, glow, {}],
        { duration: reduceMotion ? 650 : 920, easing: 'ease-in-out' },
    );
    animation.id = 'hanukkah-greeting';
}

export function SiteSpectrum({ loading = false }: { loading?: boolean }) {
    const [waves, setWaves] = useState<number[]>([]);
    const nextWaveId = useRef(0);

    return (
        <>
            <div className={`site-spectrum h-1 shrink-0 bg-gradient-to-r from-accent-pink via-accent-blue to-accent-green ${loading ? 'animate-pulse' : ''}`} />
            <button
                type="button"
                className="hanukkah-lights"
                aria-label="Happy Hanukkah, light up the strand"
                onClick={(event) => {
                    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                    lightUp(event.currentTarget, reduceMotion);
                    if (!reduceMotion) {
                        const waveId = nextWaveId.current++;
                        setWaves((active) => [...active, waveId]);
                    }
                }}
            >
                <span className="hanukkah-lights-string" aria-hidden="true">{bulbs}</span>
                <span className="hanukkah-greeting">Happy Hanukkah</span>
                <span className="hanukkah-lights-string" aria-hidden="true">{bulbs}</span>
            </button>
            {waves.map((waveId) => (
                <div
                    key={waveId}
                    className="hanukkah-sparkles"
                    aria-hidden="true"
                    onAnimationEnd={(event) => {
                        if (event.target === event.currentTarget && event.animationName === 'hanukkah-sparkles-fade') {
                            setWaves((active) => active.filter((id) => id !== waveId));
                        }
                    }}
                >
                    {sparkles}
                </div>
            ))}
        </>
    );
}
