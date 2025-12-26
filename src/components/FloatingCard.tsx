import React from 'react';
import { LucideIcon, CheckCircle2 } from 'lucide-react';

interface FloatingCardProps {
    icon: LucideIcon;
    title: string;
    subtitle: string;
    type: 'critical' | 'warning' | 'success';
    positionClass: string;
    delay?: string;
}

const FloatingCard: React.FC<FloatingCardProps> = ({ icon: Icon, title, subtitle, type, positionClass, delay = '0s' }) => {

    return (
        <div
            className={`${positionClass} animate-sequence`}
            style={{
                animationDelay: delay,
                animationFillMode: 'both',
            }}
        >
            {/* Glassmorphism card */}
            <div
                className="relative overflow-hidden rounded-xl border border-white/20 shadow-2xl shadow-slate-900/20"
                style={{
                    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 252, 0.9) 100%)',
                    backdropFilter: 'blur(20px)',
                    minWidth: '160px',
                }}
            >
                {/* Animated gradient border */}
                <div
                    className="absolute inset-0 rounded-xl opacity-50"
                    style={{
                        background: 'linear-gradient(135deg, rgba(8, 145, 178, 0.3) 0%, rgba(37, 99, 235, 0.2) 50%, rgba(239, 68, 68, 0.3) 100%)',
                        padding: '1px',
                    }}
                />

                <div className="relative flex items-stretch">
                    {/* Left Icon Section with gradient */}
                    <div
                        className="p-3 flex items-center justify-center status-indicator"
                        style={{
                            background: 'linear-gradient(135deg, var(--status-color-1) 0%, var(--status-color-2) 100%)',
                        }}
                    >
                        <div className="relative">
                            <Icon className="w-5 h-5 text-white stroke-[2.5]" />
                            {/* Pulse effect */}
                            <div className="absolute inset-0 animate-ping-slow opacity-40">
                                <Icon className="w-5 h-5 text-white" />
                            </div>
                        </div>
                    </div>

                    {/* Content Section */}
                    <div className="p-2 flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1.5">
                            <span className="status-badge text-[10px] font-bold px-2 py-0.5 rounded-full text-white uppercase tracking-wider">
                                {type === 'success' ? 'Secure' : 'Critical'}
                            </span>
                            <div className="status-icon w-5 h-5 rounded-full border-2 flex items-center justify-center">
                                <CheckCircle2 className="w-3 h-3 resolved-check opacity-0" />
                                <Icon className="w-3 h-3 active-icon" />
                            </div>
                        </div>

                        <h4 className="font-bold text-sm text-slate-800 leading-tight truncate mb-0.5">{title}</h4>
                        <p className="text-[11px] text-slate-500 truncate font-medium">{subtitle}</p>

                        {/* Progress bar */}
                        <div className="mt-2 h-1 bg-slate-100 rounded-full overflow-hidden">
                            <div className="progress-bar h-full rounded-full transition-all duration-500" />
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
                @keyframes ping-slow {
                    0% { transform: scale(1); opacity: 0.5; }
                    50% { transform: scale(1.5); opacity: 0; }
                    100% { transform: scale(1.5); opacity: 0; }
                }
                .animate-ping-slow {
                    animation: ping-slow 2s cubic-bezier(0, 0, 0.2, 1) infinite;
                }

                @keyframes sequence {
                    /* Phase 1: Entry (0% - 3%) */
                    0% { 
                        transform: translateY(15px) scale(0.9);
                        opacity: 0;
                        --status-color-1: #ef4444;
                        --status-color-2: #dc2626;
                    }
                    3% { 
                        transform: translateY(0) scale(1);
                        opacity: 1;
                        --status-color-1: #ef4444;
                        --status-color-2: #dc2626;
                    }

                    /* Phase 2: Critical state (3% - 12%) */
                    12% { 
                        transform: translateY(0);
                        opacity: 1;
                        --status-color-1: #ef4444;
                        --status-color-2: #dc2626;
                    }

                    /* Phase 3: Resolving transition (12% - 16%) */
                    13% { 
                        transform: scale(1.05);
                        --status-color-1: #1a1a1a;
                        --status-color-2: #0a0a0a;
                    }
                    16% { 
                        transform: scale(1);
                        opacity: 1;
                        --status-color-1: #1a1a1a;
                        --status-color-2: #0a0a0a;
                    }

                    /* Phase 4: Resolved (16% - 20%) */
                    19% { 
                        transform: translateY(0);
                        opacity: 1;
                        --status-color-1: #1a1a1a;
                        --status-color-2: #0a0a0a;
                    }

                    /* Phase 5: Exit (20% - 22%) */
                    21% { 
                        transform: translateY(-20px) scale(0.95);
                        opacity: 0;
                        --status-color-1: #1a1a1a;
                        --status-color-2: #0a0a0a;
                    }
                    100% { 
                        transform: translateY(-20px) scale(0.95);
                        opacity: 0;
                        --status-color-1: #1a1a1a;
                        --status-color-2: #0a0a0a;
                    }
                }

                .animate-sequence {
                    animation: sequence 20s cubic-bezier(0.4, 0, 0.2, 1) infinite;
                    --status-color-1: #ef4444;
                    --status-color-2: #dc2626;
                }

                .status-badge {
                    background: linear-gradient(135deg, var(--status-color-1) 0%, var(--status-color-2) 100%);
                }

                .status-icon {
                    border-color: var(--status-color-1);
                    color: var(--status-color-1);
                }

                .progress-bar {
                    background: linear-gradient(90deg, var(--status-color-1) 0%, var(--status-color-2) 100%);
                    animation: progress 20s ease-in-out infinite;
                    animation-delay: inherit;
                }

                @keyframes progress {
                    0%, 3% { width: 0%; }
                    12% { width: 40%; }
                    16% { width: 100%; }
                    100% { width: 100%; }
                }

                .resolved-check {
                    animation: show-check 20s ease-in-out infinite;
                    animation-delay: inherit;
                }
                .active-icon {
                    animation: hide-icon 20s ease-in-out infinite;
                    animation-delay: inherit;
                }

                @keyframes show-check {
                    0%, 15% { opacity: 0; }
                    16%, 100% { opacity: 1; }
                }
                @keyframes hide-icon {
                    0%, 15% { opacity: 1; }
                    16%, 100% { opacity: 0; }
                }
            `}</style>
        </div>
    );
};

export default FloatingCard;
