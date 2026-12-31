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

const MIN_RAND = 1e12;
const RANGE_RAND = 9e12;

export const newId = (): string => {
    const now = Date.now();

    if (now - lastReset > 60_000 || ids.size >= 2000) {
        ids.clear();
        lastReset = now;
    }

    let id: string;
    do {
        id =
            now.toString(36) +
            Math.floor(MIN_RAND + Math.random() * RANGE_RAND).toString(36);
    } while (ids.has(id));

    ids.add(id);
    return id;
};
export const OS_KEYS = ["ios", "android", "windows", "macos", "web"]
export const IDENTIFIER_KEYS = ["ios", "android", "windows", "macos", "web", "important"] as const;
export type CssIdentifierKey = typeof IDENTIFIER_KEYS[number];

export const checkCssIdentifierExist = (css: string, key: CssIdentifierKey) => {
    return {
        globalExist: () => new RegExp(`(^|[^-])!${key}\\b`, "i").test(css),
        localExist: () => new RegExp(`-!${key}\\b`, "i").test(css),
        clear: (targetCss: string) => {
            if (typeof targetCss !== "string")
                return targetCss;
            return targetCss.replace(new RegExp(`(-)?!${key}\\b`, "gi"), "");
        },
        clearGlobal: (targetCss: string) => {
            if (typeof targetCss !== "string")
                return targetCss;
            return targetCss.replace(new RegExp(`(^|[^-])!${key}\\b`, "gi"), "");
        },
        clearLocal: (targetCss: string) => {
            if (typeof targetCss !== "string")
                return targetCss;
            return targetCss.replace(new RegExp(`-!${key}\\b`, "gi"), "");
        }
    };
};


export const ValueIdentity = {
    chars: [":", "-"] as const,
    has: (value: any) => {
        return value && typeof value == "string" && ValueIdentity.chars.find(x => value.indexOf(x) !== -1)
    },
    isClass: (value: any) => {
        return value && typeof value == "string" && (value.trim().startsWith("."))
    },
    platform: (value: string, platformOs?: CssIdentifierKey) => {
        const flags = {
            ios: false,
            android: false,
            windows: false,
            macos: false,
            web: false,
            important: false,
            isClassName: ValueIdentity.isClass(value),
            value,
            hasFlag: false,
            supprtedPlatForm: true,
        };


        // Check and strip all identifiers dynamically
        if (value.includes("!"))
            for (const idKey of IDENTIFIER_KEYS) {
                const checker = checkCssIdentifierExist(flags.value, idKey);
                flags[idKey] = checker.localExist() || checker.globalExist();
                flags.value = checker.clear(flags.value);
                if (flags.value.toLowerCase() === `!${idKey}`) {
                    flags.isClassName = true;
                }
            }

        flags.hasFlag = flags.android || flags.ios || flags.macos || flags.web || flags.windows;

        flags.supprtedPlatForm = !platformOs || !flags.hasFlag || flags[platformOs];

        return flags;
    },
    keyValue: (value: string, platformOs?: CssIdentifierKey) => {
        value = value.trim();
        let isClassName = value === "!important" || ValueIdentity.isClass(value);

        // Initialize all flags to false
        const flags = {
            ios: false,
            android: false,
            windows: false,
            macos: false,
            web: false,
            hasFlag: false,
            important: value === "!important",
            supprtedPlatForm: true,
        };


        // Check and strip all identifiers dynamically
        if (value.includes("!"))
            for (const idKey of IDENTIFIER_KEYS) {
                const checker = checkCssIdentifierExist(value, idKey);
                flags[idKey] = checker.localExist();
                value = checker.clear(value);
            }

        let parts = value.split(":")

        // Fallback to '-' if ':' is not present
        if (parts.length < 2) {
            parts = value.split("-")
        }

        const key = parts[0];


        let parsedValue = parts.slice(1).join("-");
        if (parts.length == 1) {
            parsedValue = key;
            isClassName = true;
        }
        // Check for .className notation
        if (!(/^(\.( +)?(\d))/g.test(parsedValue.trim())) && parsedValue.trim().startsWith(".")) {
            isClassName = true;
            parsedValue = parsedValue.slice(1);
        }


        flags.hasFlag = flags.android || flags.ios || flags.macos || flags.web || flags.windows;

        flags.supprtedPlatForm = !platformOs || !flags.hasFlag || flags[platformOs];

        return {
            key,
            value: parsedValue,
            kvalue: value,
            isClassName,
            ...flags, // Exposes important, ios, android, windows, macos, web as booleans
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
    getClasses: (css: string, platFormOS?: CssIdentifierKey, globalStyle?: any, itemIndex?: number) => {
        let items = ValueIdentity.splitCss(css, platFormOS === undefined);

        let props: any = {};
        for (let item of items) {
            if (item === null)
                continue;
            const importantChecker = checkCssIdentifierExist(item, "important");
            if (importantChecker.localExist()) {
                item = importantChecker.clear(item);
            } else if (importantChecker.globalExist()) {
                continue;
            }

            // 2. Handle OS flags
            let hasAnyOsFlag = false;
            let matchesCurrentOs = false;
            
            if (item.includes("!"))
                for (const os of OS_KEYS) {
                    const checker = checkCssIdentifierExist(item, os as any);
                    if (checker.localExist() || checker.globalExist()) {
                        hasAnyOsFlag = true;
                        if (os === platFormOS) {
                            matchesCurrentOs = true;
                        }
                        item = checker.clear(item);
                    }
                }

            // Only exclude if an OS flag was specified AND none matched platFormOS
            if (hasAnyOsFlag && !matchesCurrentOs && platFormOS !== undefined) {
                continue;
            }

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