import { useState, useEffect } from "react";
export function useAsyncValue(loader, initial) {
    const [value, setValue] = useState(initial);
    useEffect(() => {
        let active = true;
        loader()
            .then((v) => {
            if (active)
                setValue(v);
        })
            .catch(console.error);
        return () => {
            active = false;
        };
    }, [loader]);
    return value;
}
