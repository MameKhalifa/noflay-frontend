import React, { useEffect, useRef, useState } from 'react';

export interface GlobeMarker {
    id: string;
    lat: number;
    lon: number;
    component: React.ReactNode;
}

interface GlobeProps {
    markers?: GlobeMarker[];
}

const Globe: React.FC<GlobeProps> = ({ markers = [] }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [markerPositions, setMarkerPositions] = useState<{ [key: string]: { x: number; y: number; opacity: number; zIndex: number } }>({});

    const stateRef = useRef({
        rotation: 0,
        markersProjection: {} as { [key: string]: { x: number; y: number; opacity: number; zIndex: number } }
    });

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const dpr = window.devicePixelRatio || 1;
        const displayWidth = 600;
        const displayHeight = 600;

        canvas.width = displayWidth * dpr;
        canvas.height = displayHeight * dpr;
        canvas.style.width = `${displayWidth}px`;
        canvas.style.height = `${displayHeight}px`;
        ctx.scale(dpr, dpr);

        const width = displayWidth;
        const height = displayHeight;
        const globeRadius = 220;
        const dotRadius = 1.3;
        const rotationSpeed = 0.005;

        stateRef.current.rotation = 1.5;

        const dots: { x: number; y: number; z: number; lat: number; lon: number }[] = [];
        const numDots = 10000;

        const continentPolygons = [
            { latRange: [15, 75], lonRange: [-165, -55], weight: 0.9 },
            { latRange: [8, 15], lonRange: [-95, -75], weight: 0.8 },
            { latRange: [-55, 12], lonRange: [-82, -35], weight: 0.8 },
            { latRange: [35, 71], lonRange: [-10, 40], weight: 0.8 },
            { latRange: [-35, 37], lonRange: [-20, 51], weight: 0.9 },
            { latRange: [0, 77], lonRange: [40, 180], weight: 1.0 },
            { latRange: [-11, 10], lonRange: [95, 150], weight: 0.7 },
            { latRange: [-41, -10], lonRange: [113, 154], weight: 0.7 }
        ];

        for (let i = 0; i < numDots; i++) {
            const phi = Math.acos(1 - 2 * (i + 0.5) / numDots);
            const theta = Math.PI * (1 + Math.sqrt(5)) * i;

            const latDeg = 90 - (phi * 180 / Math.PI);
            const lonDeg = (((theta % (2 * Math.PI)) - Math.PI) * 180 / Math.PI);

            let isLand = false;
            for (const poly of continentPolygons) {
                if (latDeg >= poly.latRange[0] && latDeg <= poly.latRange[1] &&
                    lonDeg >= poly.lonRange[0] && lonDeg <= poly.lonRange[1]) {

                    const distToEdge = Math.min(
                        latDeg - poly.latRange[0],
                        poly.latRange[1] - latDeg,
                        lonDeg - poly.lonRange[0],
                        poly.lonRange[1] - lonDeg
                    );

                    if (distToEdge > Math.random() * 5) {
                        isLand = true;
                        break;
                    }
                }
            }

            if (isLand) {
                dots.push({
                    x: globeRadius * Math.sin(phi) * Math.cos(theta),
                    y: globeRadius * Math.cos(phi),
                    z: globeRadius * Math.sin(phi) * Math.sin(theta),
                    lat: phi,
                    lon: theta
                });
            }
        }

        const animate = () => {
            ctx.clearRect(0, 0, width, height);
            stateRef.current.rotation -= rotationSpeed;
            const rotation = stateRef.current.rotation;

            // Draw outer glow ring
            const gradient = ctx.createRadialGradient(
                width / 2, height / 2, globeRadius * 0.8,
                width / 2, height / 2, globeRadius * 1.3
            );
            gradient.addColorStop(0, 'rgba(8, 145, 178, 0.08)');
            gradient.addColorStop(0.5, 'rgba(37, 99, 235, 0.04)');
            gradient.addColorStop(1, 'rgba(37, 99, 235, 0)');

            ctx.beginPath();
            ctx.arc(width / 2, height / 2, globeRadius * 1.3, 0, Math.PI * 2);
            ctx.fillStyle = gradient;
            ctx.fill();

            // Draw globe base with gradient
            const globeGradient = ctx.createRadialGradient(
                width / 2 - 60, height / 2 - 60, 0,
                width / 2, height / 2, globeRadius
            );
            globeGradient.addColorStop(0, 'rgba(241, 245, 249, 0.95)');
            globeGradient.addColorStop(0.7, 'rgba(226, 232, 240, 0.6)');
            globeGradient.addColorStop(1, 'rgba(203, 213, 225, 0.3)');

            ctx.beginPath();
            ctx.arc(width / 2, height / 2, globeRadius, 0, Math.PI * 2);
            ctx.fillStyle = globeGradient;
            ctx.fill();

            // Draw grid lines (longitude)
            ctx.strokeStyle = 'rgba(148, 163, 184, 0.15)';
            ctx.lineWidth = 0.5;
            for (let lon = 0; lon < 360; lon += 30) {
                ctx.beginPath();
                for (let lat = -90; lat <= 90; lat += 5) {
                    const phi = (90 - lat) * (Math.PI / 180);
                    const theta = lon * (Math.PI / 180);

                    const mx = globeRadius * Math.sin(phi) * Math.cos(theta);
                    const my = globeRadius * Math.cos(phi);
                    const mz = globeRadius * Math.sin(phi) * Math.sin(theta);

                    const x = mx * Math.cos(rotation) - mz * Math.sin(rotation);
                    const z = mx * Math.sin(rotation) + mz * Math.cos(rotation);
                    const y = my;

                    if (z > -50) {
                        const scale = 450 / (450 - z);
                        const x2d = (x * scale) + width / 2;
                        const y2d = (y * scale) + height / 2;

                        if (lat === -90) ctx.moveTo(x2d, y2d);
                        else ctx.lineTo(x2d, y2d);
                    }
                }
                ctx.stroke();
            }

            // Draw grid lines (latitude)
            for (let lat = -60; lat <= 60; lat += 30) {
                ctx.beginPath();
                for (let lon = 0; lon <= 360; lon += 5) {
                    const phi = (90 - lat) * (Math.PI / 180);
                    const theta = lon * (Math.PI / 180);

                    const mx = globeRadius * Math.sin(phi) * Math.cos(theta);
                    const my = globeRadius * Math.cos(phi);
                    const mz = globeRadius * Math.sin(phi) * Math.sin(theta);

                    const x = mx * Math.cos(rotation) - mz * Math.sin(rotation);
                    const z = mx * Math.sin(rotation) + mz * Math.cos(rotation);
                    const y = my;

                    if (z > -50) {
                        const scale = 450 / (450 - z);
                        const x2d = (x * scale) + width / 2;
                        const y2d = (y * scale) + height / 2;

                        if (lon === 0) ctx.moveTo(x2d, y2d);
                        else ctx.lineTo(x2d, y2d);
                    }
                }
                ctx.stroke();
            }

            // Draw dots with cyan/blue gradient based on depth
            dots.forEach(dot => {
                const x = dot.x * Math.cos(rotation) - dot.z * Math.sin(rotation);
                const z = dot.x * Math.sin(rotation) + dot.z * Math.cos(rotation);
                const y = dot.y;

                const scale = 450 / (450 - z);
                const x2d = (x * scale) + width / 2;
                const y2d = (y * scale) + height / 2;

                if (scale > 0 && z < 220) {
                    const depthFactor = (z + globeRadius) / (2 * globeRadius);
                    const alpha = Math.max(0.3, depthFactor) * 0.9;

                    if (z > -180) {
                        ctx.beginPath();
                        ctx.arc(x2d, y2d, dotRadius * scale, 0, Math.PI * 2);

                        // Gradient color from cyan to blue based on position
                        const r = Math.round(8 + (37 - 8) * depthFactor);
                        const g = Math.round(145 + (99 - 145) * depthFactor);
                        const b = Math.round(178 + (235 - 178) * depthFactor);

                        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
                        ctx.fill();
                    }
                }
            });

            // Update markers
            const newMarkerPositions: any = {};

            markers.forEach(marker => {
                const phi = (90 - marker.lat) * (Math.PI / 180);
                const theta = (marker.lon + 180) * (Math.PI / 180);

                const mx = globeRadius * Math.sin(phi) * Math.cos(theta);
                const my = globeRadius * Math.cos(phi);
                const mz = globeRadius * Math.sin(phi) * Math.sin(theta);

                const x = mx * Math.cos(rotation) - mz * Math.sin(rotation);
                const z = mx * Math.sin(rotation) + mz * Math.cos(rotation);
                const y = my;

                const scale = 450 / (450 - z);
                const x2d = (x * scale) + width / 2;
                const y2d = (y * scale) + height / 2;

                const isVisible = z > -50;
                const opacity = Math.max(0, Math.min(1, (z + 100) / 100));

                // Draw connection line from marker to globe surface
                if (isVisible && opacity > 0.3) {
                    ctx.beginPath();
                    ctx.moveTo(x2d, y2d);
                    ctx.lineTo(x2d, y2d - 30 * opacity);
                    ctx.strokeStyle = `rgba(8, 145, 178, ${opacity * 0.5})`;
                    ctx.lineWidth = 2;
                    ctx.stroke();

                    // Pulse dot at marker position
                    ctx.beginPath();
                    ctx.arc(x2d, y2d, 4 * scale, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(239, 68, 68, ${opacity})`;
                    ctx.fill();

                    // Outer pulse ring
                    ctx.beginPath();
                    ctx.arc(x2d, y2d, 8 * scale, 0, Math.PI * 2);
                    ctx.strokeStyle = `rgba(239, 68, 68, ${opacity * 0.4})`;
                    ctx.lineWidth = 1.5;
                    ctx.stroke();
                }

                newMarkerPositions[marker.id] = {
                    x: x2d,
                    y: y2d - 40,
                    opacity: isVisible ? opacity : 0,
                    zIndex: Math.floor(z)
                };
            });

            setMarkerPositions(newMarkerPositions);
            requestAnimationFrame(animate);
        };

        const animationId = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationId);

    }, [markers]);


    return (
        <div className="relative w-full h-[600px] flex items-center justify-center overflow-hidden" ref={containerRef}>
            {/* Multi-layer glow effect */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full -z-10"
                style={{
                    background: 'radial-gradient(circle, rgba(8, 145, 178, 0.15) 0%, rgba(37, 99, 235, 0.08) 40%, transparent 70%)'
                }}
            />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full blur-[60px] -z-10"
                style={{
                    background: 'radial-gradient(circle, rgba(8, 145, 178, 0.2) 0%, transparent 70%)'
                }}
            />

            <canvas ref={canvasRef} className="max-w-full" />

            {/* Render Markers */}
            {markers.map(marker => {
                const pos = markerPositions[marker.id];
                if (!pos || pos.opacity < 0.01) return null;

                return (
                    <div
                        key={marker.id}
                        className="absolute pointer-events-none transition-opacity duration-100 ease-out will-change-transform"
                        style={{
                            left: 0,
                            top: 0,
                            transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -100%)`,
                            opacity: pos.opacity,
                            zIndex: pos.zIndex + 1000
                        }}
                    >
                        {marker.component}
                    </div>
                );
            })}
        </div>
    );
};

export default Globe;
