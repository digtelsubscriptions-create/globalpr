import React, { useEffect, useState } from 'react';

interface ParticleBackgroundProps {
    className?: string;
    count?: number;
}

const ParticleBackground: React.FC<ParticleBackgroundProps> = ({ className = "fixed inset-0", count = 30 }) => {
    const [particles, setParticles] = useState<Array<{ id: number; left: string; top: string; delay: string; duration: string }>>([]);

    useEffect(() => {
        // Generate particles only on the client side to avoid hydration mismatch
        const newParticles = [...Array(count)].map((_, i) => ({
            id: i,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            delay: `${Math.random() * 10}s`,
            duration: `${6 + Math.random() * 6}s`,
        }));
        setParticles(newParticles);
    }, [count]);

    return (
        <div className={`${className} pointer-events-none z-50 overflow-hidden select-none`}>
            {particles.map((p) => (
                <div
                    key={p.id}
                    className="absolute w-1 h-1 bg-cyan-400/20 rounded-full animate-float"
                    style={{
                        left: p.left,
                        top: p.top,
                        animationDelay: p.delay,
                        animationDuration: p.duration,
                    }}
                />
            ))}
        </div>
    );
};

export default ParticleBackground;
