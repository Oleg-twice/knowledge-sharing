import { useEffect, useEffectEvent } from 'react';
import { createConnection } from './connect.js';
import { showNotification } from './notifications.js';


export const useNewUpdateInfo = ({ table, muted }: { table: string, muted: boolean }) => {
    const onConnected = useEffectEvent((table: string) => {
        console.log('✅ Connected to ' + table + ' (muted: ' + muted + ')');
        if (!muted) {
            showNotification('Connected to ' + table);
        }
    });

    useEffect(() => {
        const connection = createConnection(table);
        console.log('⏳ Connecting to ' + table + '...');
        connection.on('connected', () => {
            onConnected(table);
        });
        connection.connect();
        return () => {
            console.log('❌ Disconnected from ' + table);
            connection.disconnect();
        }
    }, [table]);
};