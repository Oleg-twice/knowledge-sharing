import { useState, useTransition } from 'react';
import './AnimatedComponent.css';

export const AnimatedComponent = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [isPending, startTransition] = useTransition();

    const handleClick = async () => {
        setIsVisible(false);
        startTransition(async () => {
            await new Promise(res => setTimeout(res, 3000));
            setIsVisible(true);
        });
    };

    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'row',
                height: '200px',
                alignItems: 'flex-start',
                justifyContent: 'flex-start',
                gap: '16px',
            }}
        >
            <button onClick={handleClick} disabled={isPending}>
                Показати інформацію
            </button>
            <div style={{ width: '50%' }}>
                {isPending && (
                    <div
                        style={{
                            padding: '16px',
                            borderRadius: '8px',
                            textAlign: 'left',
                            width: '200px',
                            border: '1px solid #ccc',
                            height: '100px'
                        }}
                    >
                        <div className="skeleton skeleton-line" />
                        <div className="skeleton skeleton-line" />
                        <div className="skeleton skeleton-line" />
                        <div className="skeleton skeleton-line" />
                    </div>
                )}
                {isVisible && (
                    <div
                        style={{
                            opacity: 1,
                            transition: 'opacity 0.5s',
                            padding: '16px',
                            borderRadius: '8px',
                            textAlign: 'left',
                            width: '200px',
                            border: '1px solid #ccc',
                            height: '100px'
                        }}
                    >
                        <div>User: Amigo</div>
                        <div>Age: 23</div>
                        <div>Gender: male</div>
                        <div>City: Kyiv</div>
                    </div>
                )}
            </div>
        </div>
    );
};