import { useState, useCallback, type ChangeEvent } from "react";

export const useInput = ({ validate }: { validate?: (v: string) => string }) => {
    const [value, setValue] = useState('');

    const onInputChange = useCallback((e: ChangeEvent<HTMLInputElement>) => {
        let val = e.target.value;
        setValue(validate ? validate(val) : val)
    }, [validate]);

    return {
        value,
        onInputChange,
    }
}
