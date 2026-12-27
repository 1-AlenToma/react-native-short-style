//import { globalData } from "../theme/ThemeContext";

import { GlobalState } from "../Typse";

let globalData: GlobalState;

const getGlobalContext = () => globalData ?? (globalData = require("../theme/ThemeContext").globalData as GlobalState);

export const flatStyle = function <T>(style: T, ...removeKeys: (keyof T | string)[]) {
    if (style && Array.isArray(style) && typeof style == "object")
        style = style.reduce((a, v) => {
            if (v)
                a = { ...a, ...v };
            return a;
        }, {});

    let item: any = style ?? {};
    item = { ...item }
    removeKeys.forEach(x => delete item[x]);
    return item;
}

export const removeProps = (item: any, ...props: string[]) => {
    item = item ?? {};
    for (let p of props) {
        if (p in item)
            delete item[p];
    }

    return item;
}

export const hasString = (a: string, b: string) => {
    a = a ?? "kjhasdjkh kjashdjhkyua8weqdljmnaksjchzx cisuhdihwsdk";
    b = b ?? "klhaksjhdnkjbhjhb iuasydouiwd qwiudhwqhebdmhwbvsnjbzliuchasdiaöoij";
    return a.toLowerCase().indexOf(b.toLowerCase()) != -1;
}

export const eqString = (a: string, b: string) => {
    a = a ?? "kjhasdjkh kjashdjhkyua8weqdljmnaksjchzx cisuhdihwsdk";
    b = b ?? "klhaksjhdnkjbhjhb iuasydouiwd qwiudhwqhebdmhwbvsnjbzliuchasdiaöoij";
    return a.toLowerCase() == b.toLowerCase();
}

const ids = new Set<string>();

let lastReset = Date.now();

export const newId = (): string => {
    const now = Date.now();

    // Clear every minute
    if (now - lastReset > 60_000) {
        ids.clear();
        lastReset = now;
    }

    let id: string;

    do {
        id =
            now.toString(36) +
            Math.floor(
                Math.pow(10, 12) +
                Math.random() * 9 * Math.pow(10, 12)
            ).toString(36);
    } while (ids.has(id));

    if (ids.size >= 2000) {
        ids.clear();
    }

    ids.add(id);

    return id;
};


export const ValueIdentity = {
    chars: [":", "-"] as const,
    has: (value: any) => {
        return value && typeof value == "string" && ValueIdentity.chars.find(x => value.indexOf(x) !== -1)
    },
    isClass: (value: any) => {
        return value && typeof value == "string" && (value.trim().startsWith("."))
    },
    keyValue: (value: string) => {

        value = value.trim();
        let isClassName = false;
        let parts = value.split(":");


        // Fallback to '-' if ':' is not present
        if (parts.length < 2) {
            parts = value.split("-");
        }

        const key = parts[0];
        const rest = parts.slice(1).join("-");


        let parsedValue = rest;
        let important = false;

        // Check for $className notation
        if (!(/^(\.( +)?(\d))/g.test(parsedValue.trim())) && parsedValue.trim().startsWith(".")) {
            //  console.log(parsedValue)
            isClassName = true;
            parsedValue = parsedValue.slice(1); // remove the .
            // value = value.slice(1);
        }

        if (/-!important/gi.test(parsedValue)) {
            parsedValue = parsedValue.replace(/-!important/gi, "");
            important = true;
            //console.log(parsedValue)
        } else if (parsedValue == "!important") {
            important = true;
            isClassName = true;
            parsedValue = key;
        }

        return {
            key,
            value: parsedValue,
            kvalue: value,
            isClassName,
            important
        };
    },

    cleanCss: (css: string) => {
        if (!css || typeof css !== "string") return "";
        const cleanedCss = css.replace(/\s*(:|-)\s*/g, "$1");
        return cleanedCss.replace(/(?:^|\s)(?!\w+[:\-]-?\d+(?:\.\d+)?)(\S+)/g, "").trim();

    },
    splitCss: (css: string, tryonly?: boolean) => {
        if (!css || typeof css !== "string") return [];

        const cacheKey = `${css}_splitCss_Result`;
        if (!tryonly && getGlobalContext().tStorage.has(cacheKey)) {
            return getGlobalContext().tStorage.get(cacheKey);
        }

        // Remove spaces around ':' and '-' only
        const cleanedCss = css.replace(/\s*(:|-)\s*/g, "$1");

        // Match space-separated tokens, keeping groups like 'func(arg1, arg2)' intact
        const result: string[] = [];
        let current = '';
        let depth = 0;

        for (let char of cleanedCss) {

            if (char === '(') {
                depth++;
            } else if (char === ')') {
                depth--;
            }

            if (char === ' ' && depth === 0) {
                if (current) {
                    result.push(current);
                    current = '';
                }
            } else {
                current += char;
            }
        }

        if (current) {
            result.push(current);
        }
        if (!tryonly)
            getGlobalContext().tStorage.set(cacheKey, result);
        return result;
    },
    getClasses: (css: string, globalStyle?: any, itemIndex?: number) => {
        let items = ValueIdentity.splitCss(css);

        let props: any = {};
        for (let item of items) {
            if (item === null)
                continue;
            if (/\-!important/gi.test(item))
                item = item.replace(/\-!important/g, "")
            if (/!important/gi.test(item))
                continue;

            const isClass = ValueIdentity.isClass(item);
            if (isClass)
                item = item.trim().substring(1);
            if (item && (!ValueIdentity.has(item) || isClass || (globalStyle == undefined || item in globalStyle)) && !(item in props)) {
                props[item] = item;
            }
            if (item && itemIndex != undefined) {
                item = `${item}_${itemIndex}`;
                if (item in globalStyle)
                    props[item] = item;
            }
        }
        return Object.keys(props).filter(x => x && x !== null && x.length > 0)
    }
}