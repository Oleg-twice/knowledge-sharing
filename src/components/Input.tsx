/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { emitter } from "../services/EventEmitter";

export const Input = ({ onChange }: { onChange: (s: any) => void}) => {
    const [value, setValue] = useState('');

    useEffect(() => {
        const cb = (val: string) => setValue(val);
        emitter.listen('Input event', cb);

        return () => {
            emitter.removeListener('Input event', cb);
        };
    }, []);

    return (<input onChange={onChange} value={value}  />)
};
