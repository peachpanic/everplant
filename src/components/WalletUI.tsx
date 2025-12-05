'use client';

import { useState, useEffect } from 'react';
import { EventBus } from '@/game/EventBus';
import {
    ConnectWallet,
    Wallet,
    WalletDropdown,
    WalletDropdownDisconnect,
} from '@coinbase/onchainkit/wallet';
import {
    Address,
    Avatar,
    Name,
    Identity,
} from '@coinbase/onchainkit/identity';

export function WalletUI() {
    const [show, setShow] = useState(false);
    const [isConnected, setIsConnected] = useState(false);

    useEffect(() => {
        EventBus.on('show-wallet-ui', setShow);
        return () => {
            EventBus.off('show-wallet-ui', setShow);
        };
    }, []);

    const handleConnect = () => {
        setIsConnected(true);
        EventBus.emit('wallet-connected');
    };

    if (!show) return null;

    return (
        //ok, now time to test with real onchainkit wallet
        <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
            <div className="pointer-events-auto">
                <Wallet>
                    <ConnectWallet>
                        <Avatar className="h-6 w-6" />
                        <Name />
                    </ConnectWallet>
                    <WalletDropdown>
                        <Identity className="px-4 pt-3 pb-2" hasCopyAddressOnClick>
                            <Avatar />
                            <Name />
                            <Address className="text-gray-500" />
                        </Identity>
                    </WalletDropdown>
                </Wallet>
            </div>
        </div>
    );
}