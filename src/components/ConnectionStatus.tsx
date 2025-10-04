import { useState, useEffect } from 'react';
import { Check, Wifi, WifiOff, RotateCw } from 'lucide-react';

interface ConnectionStatusProps {
    isOnline: boolean;
    lastSyncTime?: Date;
}

export function ConnectionStatus({
    isOnline,
    lastSyncTime,
}: ConnectionStatusProps) {
    const [showSyncAnimation, setShowSyncAnimation] = useState(false);

    useEffect(() => {
        if (isOnline && lastSyncTime) {
            setShowSyncAnimation(true);
            const timer = setTimeout(() => setShowSyncAnimation(false), 2000);
            return () => clearTimeout(timer);
        }
    }, [isOnline, lastSyncTime]);

    return (
        <div className="flex items-center space-x-2 text-sm">
            <div className="flex items-center space-x-1">
                {isOnline ? (
                    <>
                        <Wifi className="h-4 w-4 text-green-600" />
                        <span className="text-green-600 hidden sm:inline">
                            Online
                        </span>
                    </>
                ) : (
                    <>
                        <WifiOff className="h-4 w-4 text-red-600" />
                        <span className="text-red-600 hidden sm:inline">
                            Offline
                        </span>
                    </>
                )}
            </div>

            {isOnline && showSyncAnimation && (
                <div className="flex items-center space-x-1 text-blue-600">
                    <RotateCw className="h-3 w-3 animate-spin" />
                    <span className="text-xs hidden sm:inline">Syncing...</span>
                </div>
            )}

            {isOnline && lastSyncTime && !showSyncAnimation && (
                <div className="flex items-center space-x-1 text-gray-500">
                    <Check className="h-3 w-3" />
                    <span className="text-xs hidden sm:inline">
                        Synced {lastSyncTime.toLocaleTimeString()}
                    </span>
                </div>
            )}
        </div>
    );
}
