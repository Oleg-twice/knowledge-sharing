import { useEffect, useRef } from 'react';
import { createConnection } from './connect.js';
import { showNotification } from './notifications.js';

export const useOldUpdateInfo = ({ table, muted }: { table: string, muted: boolean }) => {
    const mutedRef = useRef(muted);

    useEffect(() => {
        mutedRef.current = muted;
    }, [muted]);

    useEffect(() => {
        const connection = createConnection(table);
        console.log('⏳ Connecting to ' + table + '...');
        connection.on('connected', () => {
            if (!mutedRef.current) {
                showNotification('Connected to ' + table);
            }
        });
        connection.connect();
        return () => {
            console.log('❌ Disconnected from ' + table);
            connection.disconnect();
        };
    }, [table]);
};