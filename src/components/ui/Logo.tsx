import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const Logo: React.FC<LogoProps> = ({ className = '', showText = true, size = 'md' }) => {
  const sizeClasses = {
    sm: 'text-base',
    md: 'text-xl',
    lg: 'text-2xl',
  };

  const arcSizes = {
    sm: { width: 60, height: 8, strokeWidth: 2 },
    md: { width: 80, height: 10, strokeWidth: 2.5 },
    lg: { width: 100, height: 12, strokeWidth: 3 },
  };

  const arcSize = arcSizes[size];

  return (
    <div className={`flex items-center ${className}`}>
      {showText ? (
        <div className="flex flex-col items-start">
          {/* NEURO - Top Line */}
          <span className={`text-white font-heading font-bold ${sizeClasses[size]} leading-tight tracking-tight uppercase`}>
            NEURO
          </span>
          {/* VAULT - Bottom Line with Arc */}
          <div className="relative inline-block">
            <span className={`text-white font-heading font-bold ${sizeClasses[size]} leading-tight tracking-tight uppercase block`}>
              VAULT
            </span>
            {/* Teal Arc beneath VAULT - extends slightly beyond text width */}
            <svg
              className="absolute -bottom-1"
              style={{ left: '-5%', width: '110%' }}
              height={arcSize.height}
              viewBox={`0 0 ${arcSize.width} ${arcSize.height}`}
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="none"
            >
              <path
                d={`M${arcSize.width * 0.05} ${arcSize.height * 0.7} Q${arcSize.width * 0.5} ${arcSize.height * 0.2} ${arcSize.width * 0.95} ${arcSize.height * 0.7}`}
                stroke="#00D3C4"
                strokeWidth={arcSize.strokeWidth}
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </div>
        </div>
      ) : (
        <div className="w-10 h-10 bg-cyber-blue rounded-lg flex items-center justify-center">
          <span className="text-deep-navy font-heading font-bold text-xl">NV</span>
        </div>
      )}
    </div>
  );
};

export default Logo;

