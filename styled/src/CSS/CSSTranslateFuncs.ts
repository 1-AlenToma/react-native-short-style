import { CSSStyle, CSSStyleSheetStyle } from "./CSSStyle";
import { IDENTIFIER_KEYS, ValueIdentity, checkCssIdentifierExist } from "../config/CSSMethods";
import { ShortCSS } from "../CSS_Props_Keys/validStyles";
import { StylesAttributes } from "../CSS_Props_Keys/style-attributes";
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

export const validatePropValue = (propName: string, kValue: any) => {
    if (isDev && propName && StylesAttributes[propName]) {
        const propStyle = StylesAttributes[propName];
        const val = checkObject(checkNumber(kValue.value))
        if (val && typeof val === "string" && (/^(undefined|null)$/i.test(val) || val.startsWith(".")))
            return true;

        if (propStyle !== undefined && val !== null && val !== undefined) {
            let isValid = true;
            let expectedDesc = '';

            // 1. Enum Array (e.g., ['flex', 'none', 'contents'])
            if (Array.isArray(propStyle)) {
                if (propName === 'fontVariant' && Array.isArray(val)) {
                    isValid = val.every((v) => propStyle.includes(v));
                } else if (propName === 'fontWeight' && typeof val === 'number') {
                    // React Native (0.71+) & Web CSS accept numeric font weights (e.g. 500, 700)
                    isValid = (val >= 1 && val <= 1000) || propStyle.includes(String(val));
                } else {
                    isValid = propStyle.includes(val);
                }
                expectedDesc =
                    propName === 'fontWeight'
                        ? `one of [${propStyle.join(', ')}] or a number (1–1000)`
                        : `one of [${propStyle.join(', ')}]`;
            }
            // 2. Primitive / Schema String Descriptor
            else if (typeof propStyle === 'string') {
                if (propStyle.startsWith('deprecated')) {
                    console.warn(`[ShortCSS] "${propName}" (from "${kValue.key}") is deprecated in React Native. Use "transform" instead.`);
                }

                switch (propStyle) {
                    case 'DimensionValue':
                        isValid =
                            (typeof val === 'number' && !Number.isNaN(val)) ||
                            (typeof val === 'string' &&
                                (val.trim() === 'auto' ||
                                    /^-?(?:\d+(?:\.\d+)?|\.\d+)(px|%|em|rem|vh|vw|vmin|vmax|pt|deg|rad)?$/i.test(val.trim()) ||
                                    /^(calc|min|max|clamp)\(.+\)$/i.test(val.trim())));
                        expectedDesc = 'a number, percentage (e.g. "50%"), CSS unit, or "auto"';
                        break;

                    case 'color':
                        isValid =
                            typeof val === 'string' &&
                            val.trim().length > 0 &&
                            (
                                /^#([0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(val.trim()) ||
                                /^(rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch)\(.+\)$/i.test(val.trim()) ||
                                /^var\(--.+\)$/.test(val.trim()) ||
                                /^[a-zA-Z]+$/.test(val.trim()) // Named CSS colors (e.g. 'red', 'transparent')
                            );
                        expectedDesc = 'a valid color string (hex, rgb/rgba, hsl/hsla, or named color)';
                        break;

                    case 'number':
                    case 'deprecated (number)':
                        isValid = typeof val === 'number' && !Number.isNaN(val);
                        expectedDesc = 'a number';
                        break;

                    case 'number | "auto"':
                        isValid = val === 'auto' || (typeof val === 'number' && !Number.isNaN(val));
                        expectedDesc = 'a number or "auto"';
                        break;

                    case 'number | "infinite"':
                        isValid = val === 'infinite' || (typeof val === 'number' && !Number.isNaN(val));
                        expectedDesc = 'a number or "infinite"';
                        break;

                    case 'number | "none"':
                        isValid = val === 'none' || (typeof val === 'number' && !Number.isNaN(val));
                        expectedDesc = 'a number or "none"';
                        break;

                    case 'number | string':
                        isValid = typeof val === 'number' || typeof val === 'string';
                        expectedDesc = 'a number or string';
                        break;

                    case 'boolean':
                        isValid = typeof val === 'boolean';
                        expectedDesc = 'a boolean';
                        break;

                    case 'string':
                        isValid = typeof val === 'string';
                        expectedDesc = 'a string';
                        break;

                    case '{ width: number, height: number }':
                        isValid =
                            typeof val === 'object' &&
                            val !== null &&
                            typeof val.width === 'number' &&
                            typeof val.height === 'number';
                        expectedDesc = '{ width: number, height: number }';
                        break;

                    case 'TransformItem[] | string':
                        isValid = Array.isArray(val) || typeof val === 'string';
                        expectedDesc = 'an array of transform objects or a CSS transform string';
                        break;

                    case 'string | BoxShadowValue[]':
                        isValid = typeof val === 'string' || Array.isArray(val);
                        expectedDesc = 'a CSS box-shadow string or array of BoxShadowValue objects';
                        break;

                    case 'string | FilterFunction[]':
                        isValid = typeof val === 'string' || Array.isArray(val);
                        expectedDesc = 'a CSS filter string or array of FilterFunction objects';
                        break;

                    case 'string | GradientObject[]':
                        isValid = typeof val === 'string' || Array.isArray(val);
                        expectedDesc = 'a CSS gradient string or array of gradient objects';
                        break;

                    case 'string | number[]':
                        isValid = typeof val === 'string' || (Array.isArray(val) && val.every((n) => typeof n === 'number'));
                        expectedDesc = 'a string or number[]';
                        break;

                    case 'deprecated (number[])':
                        isValid = Array.isArray(val) && val.every((n) => typeof n === 'number');
                        expectedDesc = 'number[]';
                        break;
                }
            }

            if (!isValid) {
                console.warn(
                    `[ShortCSS] Invalid value for "${propName}" (key: "${kValue.key}"): received ${JSON.stringify(val)} (${typeof val}), expected ${expectedDesc}.\nif its a class start it by .`,
                    new Error().stack
                );

                return false;
            }
        }
    }
    return true;
}

export const internalTranslation = (css: string, selector: string) => {
    try {
        const rawItems = ValueIdentity.splitCss(css, true) ?? [];
        let _css = "";
        const globalImportant = checkCssIdentifierExist(css, "important").globalExist();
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
                    value = null;
                } else if (kValue.isClassName) {
                    _css += ` ${token}`;
                    continue;
                }

                const propName = ShortCSS[kValue.key] ?? ShortCSS[kValue.key.toLowerCase()];
                if (propName && isDev) {
                    if (!validatePropValue(propName, kValue))
                        console.warn("Full CSS for warn", css, "\nSelector:", selector)
                }
                if (!kValue.isClassName || propName) {
                    if (!propName && isDev) {
                        console.warn(
                            kValue,
                            value,
                            "not found in react-native style props, it may be a class, that will be parsed later.\n note: All classes should begin with `.`"
                        );
                    }
                    const serializedVal = typeof value === "object" ? JSON.stringify(value) : value;

                    _css += ` ${propName ?? kValue.key}-${serializedVal}`;
                    for (let pl of IDENTIFIER_KEYS) {
                        if (kValue[pl])
                            _css += `-!${pl}`;
                    }
                    continue;
                }
            }

            _css += ` ${token}`;
        }
        if (globalImportant)
            _css += ` ${_css.trim()} !important`;
        return _css.trim();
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
        if (!(value instanceof CSSStyleSheetStyle) && !(value instanceof CSSStyle) && typeof value === "function")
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
