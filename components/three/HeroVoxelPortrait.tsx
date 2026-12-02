'use client';

import { useState, useEffect, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import Image from 'next/image';
import { VoxelScene } from './VoxelScene';
import { useDeviceCapabilities } from '@/hooks';
import { PERFORMANCE_BUDGETS, type PerformanceTier } from '@/lib/three/performance-config';
import type { VoxelConfig } from '@/types/three';

interface HeroVoxelPortraitProps {
    className?: string;
    tier?: PerformanceTier;
}

/**
 * Optimized Binary Voxel Portrait for Hero Section
 * Pre-configured with adaptive performance budgets
 */
export default function HeroVoxelPortrait({ className = '', tier }: HeroVoxelPortraitProps) {
    const [isLoading, setIsLoading] = useState(true);
    const [imagePath, setImagePath] = useState('/images/profile.jpg');
    const capabilities = useDeviceCapabilities();

    useEffect(() => {
        // Check for WebP support and use WebP if available
        const checkWebPSupport = () => {
            const elem = document.createElement('canvas');
            if (elem.getContext && elem.getContext('2d')) {
                const isWebPSupported = elem.toDataURL('image/webp').indexOf('data:image/webp') === 0;
                if (isWebPSupported) {
                    setImagePath('/images/profile.webp');
                }
            }
        };

        checkWebPSupport();
    }, []);

    const activeTier: PerformanceTier = tier ?? capabilities.suggestedTier;
    const budget = PERFORMANCE_BUDGETS[activeTier];

    // Keep physical portrait scale constant while adapting pixel density to tier budget
    const config: VoxelConfig = useMemo(() => ({
        threshold: 129,
        pixelStep: budget.pixelStep,
        geometryMode: 'cube',
        voxelSize: 0.08 * budget.pixelStep,
        invertBinary: false,
        useTextMode: false,
        preserveColor: false,
        zDepth: 0.15,
    }), [budget.pixelStep]);

    if (!capabilities.hasWebGL) {
        return (
            <div className={`relative w-full h-full flex items-center justify-center ${className}`} style={{ minHeight: '100vh' }}>
                <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full overflow-hidden border border-blue-500/30 opacity-60">
                    <Image
                        src={imagePath}
                        alt="Subash Tharu"
                        fill
                        className="object-cover grayscale contrast-125"
                        priority
                    />
                </div>
            </div>
        );
    }

    return (
        <div className={`w-full h-full ${className}`} style={{ minHeight: '100vh' }}>
            {/* Loading placeholder to prevent CLS */}
            {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-b from-transparent via-blue-900/5 to-black">
                    <div className="w-16 h-16 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin" />
                </div>
            )}

            <Canvas
                camera={{ position: [20, 15, 20], fov: 45 }}
                className="bg-transparent"
                gl={{
                    alpha: true,
                    antialias: !capabilities.isMobile,
                    powerPreference: 'high-performance',
                }}
                dpr={[1, budget.dpr]}
                onCreated={() => setIsLoading(false)}
            >
                <VoxelScene
                    imagePath={imagePath}
                    config={config}
                />
            </Canvas>
        </div>
    );
}
