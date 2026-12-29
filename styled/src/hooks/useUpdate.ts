import { useState } from "react";


export const useUpdate = () => {
    const [value, setValue] = useState(0);

    const update = () => {
        setValue(x => (x + 1 < 1000) ? x + 1 : 1);
    }

    return update;
}