import { CSSStyle, CSSStyleSheetStyle } from "./CSSStyle";
import { ValueIdentity } from "../config/CSSMethods";
import { StylesAttributes, ShortCSS } from "./validStyles";
const isDev =
    typeof __DEV__ !== "undefined"
        ? __DEV__
        : typeof process !== "undefined" && process.env?.NODE_ENV !== "production";

export const hasKeys = (obj: unknown): obj is Record<string, any> => {
    if (!obj || typeof obj !== "object" || Array.isArray(obj)) {
        return false;
    }
    for (const key in obj) {
        if (Object.prototype.hasOwnProperty.call(obj, key)) {
            return true;
        }
    }
    return false;
};


export const internalTranslation = (css: string, selector: string) => {
    try {
        const rawItems = ValueIdentity.splitCss(css, true) ?? [];
        let _css = "";
        const globalImportant = /(^|[^-])!important\b/.test(css);
        for (const rawToken of rawItems) {
            const token = rawToken?.trim();
            if (!token || token === "!important") continue;

            if (token.startsWith(".")) {
                _css += ` ${token}`;
                continue;
            }

            if (ValueIdentity.has(token)) {
                const kValue = ValueIdentity.keyValue(token);
                let value = kValue.isClassName
                    ? kValue.value
                    : checkObject(checkNumber(kValue.value));

                if (typeof value === "string" && /^(undefined|null)$/i.test(value)) {
                    value = undefined;
                } else if (kValue.isClassName) {
                    _css += ` ${token}`;
                    continue;
                }

                const propName = ShortCSS[kValue.key] ?? ShortCSS[kValue.key.toLowerCase()];
                if (!kValue.isClassName || propName) {
                    if (!propName && isDev) {
                        console.warn(
                            kValue,
                            value,
                            "not found in react-native style props, it may be a class, that will be parsed later.\n note: All classes should begin with `.`"
                        );
                    }
                    const serializedVal = typeof value === "object" ? JSON.stringify(value) : value;
                    _css += ` ${propName ?? kValue.key}-${serializedVal}${kValue.important ? "-!important" : ""}`;
                    continue;
                }
            }

            _css += ` ${token}`;
        }
        if (globalImportant)
            _css += `${_css.trim()} !important`;
        return _css.trim();

        /*
        _css = _css.trim();
        const cleanedItems = ValueIdentity.splitCss(_css, true) ?? [];
        const style: Record<string, any> = { important: { hasCls: false }, hasCls: false };

        for (const rawToken of cleanedItems) {
            const token = rawToken?.trim();
            if (!token) continue;

            const kValue = ValueIdentity.keyValue(token);
            let parsedVal = checkObject(checkNumber(kValue.value));

            if (typeof parsedVal === "string" && /^(undefined|null)$/i.test(parsedVal)) {
                parsedVal = undefined;
            }

            const cssPropName = ShortCSS[kValue.key] ?? ShortCSS[kValue.key.toLowerCase()];

            if (token.startsWith(".") || kValue.isClassName || !cssPropName) {
                if (kValue.important || globalImportant) {
                    style.important[kValue.kvalue] = "_cls"; // Consistent key format with non-important
                    style.important.hasCls = true;
                } else {
                    style[kValue.kvalue] = "_cls";
                    style.hasCls = true; // Only set when root actually has a _cls
                }
                continue;
            }

            if (kValue.important || globalImportant) {
                style.important[kValue.key] = parsedVal;
            } else {
                style[kValue.key] = parsedVal;
            }
        }

        if (!style.important.hasCls) delete style.important.hasCls;
        if (!style.hasCls) delete style.hasCls;
        if (!hasKeys(style.important)) delete style.important;
        // console.info("Internal parsedType", css, "style", style)

        for (let key in style) {
            if (key == "hasCls") continue;
            if (style[key] !== "_cls") {
                return style;
            }

        }*/
        return css;
    } catch (e) {
        console.error("CSS translation Error", e, css);
        return css;
    }
};



export const checkNumber = (value: string): any => {
    if (/^(-?)((\d)|((\d)?\.\d))+$/.test(value)) {
        return parseFloat(value);

    }
    return value;
};

export const tryFunc = (value: any, toStr?: boolean, notStyleSheet?: boolean) => {
    try {
        value = !notStyleSheet ? value(new CSSStyleSheetStyle()) as any : value(new CSSStyle());
        if (toStr && value)
            return value.toString().trim();
        return value;
    } catch {
        console.warn("its ok, failed to parse", value.toString());
        return value
    }
}

export const checkObject = (value: string) => {
    try {
        if (typeof value == "string" && /\{|\}|\[|\]/g.test(value)) {
            return eval(value);
        }
    } catch (e) { }
    return value;
};

export const cleanKey = (k: string) => {
    return (k ?? "").indexOf(".") != -1 ? k.substring(1) : k;
}
export const serilizeCssStyle = (...styles: any[]) => {
    let sItem = {};
    let fn = (s: any) => {
        if (typeof s == "function")
            return tryFunc(s, true);
        return s;
    };
    for (let style of styles) {
        for (let k in style ?? {}) {
            let ck = cleanKey(k);
            sItem[ck] = fn(style[k]);
            if (typeof style[k] == "function")
                style[k] = sItem[ck];
        }
    }
    return sItem;
};
