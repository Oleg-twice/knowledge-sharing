import { useState } from 'react';
import { Theory } from './Theory';
import { useNewUpdateInfo } from './useNewUpdateInfo';

export function LiveGames() {
    const [table, setTable] = useState('all');
    const [muted, setMuted] = useState(false);
    useNewUpdateInfo({table, muted});
    //useOldUpdateInfo({ table, muted });

    return (
        <>
            <Theory />
            <hr />
            <label>
                Вибери тип гри:{' '}
                <select
                    value={table}
                    onChange={e => setTable(e.target.value)}
                >
                    <option value="all">Всі</option>
                    <option value="roulette">Рулетка</option>
                    <option value="poker">Покер</option>
                </select>
            </label>
            <label>
                <input
                    type="checkbox"
                    checked={muted}
                    onChange={e => setMuted(e.target.checked)}
                />
                Вимкнути сповіщення
            </label>
            <hr />
            <h1>Вітаю! Ви граєте в {table}!</h1>
        </>
    );
}
