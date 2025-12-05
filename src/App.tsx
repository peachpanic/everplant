'use client';

import { useRef, useState, useEffect } from 'react';
import { IRefPhaserGame, PhaserGame } from './PhaserGame';
import { WalletUI } from './components/WalletUI';
import { EventBus } from './game/EventBus';

function App() {
    const [isConnected, setIsConnected] = useState(false);
    const phaserRef = useRef<IRefPhaserGame | null>(null);

    useEffect(() => {
        const handleConnect = () => setIsConnected(true);
        EventBus.on('wallet-connected', handleConnect);
        return () => {
            EventBus.off('wallet-connected', handleConnect);
        };
    }, []);

    const currentScene = (scene: Phaser.Scene) => {
        // Track scene if needed
    };

    return (
        <div id="app" className="relative w-screen h-screen overflow-hidden">
            <PhaserGame ref={phaserRef} currentActiveScene={currentScene} />
            <WalletUI />
        </div>
    );
}

export default App;