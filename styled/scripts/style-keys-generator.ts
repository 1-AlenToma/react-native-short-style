import fs from "fs";
import path from "path";

import { StyleAttributeKey, StyleAttributesMap, StylesAttributes } from '../src/CSS_Props_Keys/style-attributes';

export type ValueType = StyleAttributesMap;

export interface ShortCssItem {
    key: StyleAttributeKey;
    shortKey: string;
    lookup: Record<string, StyleAttributeKey>;
}

const KEY_EXCEPTIONS: Partial<Record<StyleAttributeKey, string>> = {
    marginBlock: 'maBl',
    paddingBlock: 'paBl',
    borderBlockColor: 'boBCo',
    borderCurve: 'boCu',
    direction: 'dir',
    marginHorizontal: 'maHo',
    shadowOffset: 'shadowOffset',
    fontStyle: 'fontStyle',
    border: "border",
    contain: "contain",
    container: "container",
    columns: "columns",
    content: "content",
    float: "float",
    mask: "mask",
    marginBlockStart: "marginBlockStart",
    maskImage: "maskImage",
    maskRepeat: "maskRepeat",
    maskSize: "maskSize",
    maskType: "maskType",
    overscrollBehavior: "overscrollBehavior",
    widows: "widows",
    borderBlock: "borderBlock",
    borderBlockStart: "borderBlockStart",
    borderBlockStyle: "borderBlockStyle",
    borderBlockWidth: "borderBlockWidth",
    borderCollapse: "borderCollapse",
    borderImage: "borderImage",
    borderImageWidth: "borderImageWidth",
    borderRight: "boRd",
    boxSizing: "boxSizing",
    borderSpacing: "borderSpacing",
    boxShadow: "boxShadow",
    backgroundClip: "backgroundClip",
    fontStretch:"fontStretch",
    fontSynthesis: "fontSynthesis",
    textOrientation: "textOrientation",
};

export const buildShortCss = () => {
    const shortCss: ShortCssItem[] = [];
    const usedShortKeys = new Set<string>();
    const shortStylesEnum: Record<string, StyleAttributeKey> = {};
    let classMethods = '';

    for (const k of Object.keys(StylesAttributes) as StyleAttributeKey[]) {
        let shortKey = KEY_EXCEPTIONS[k] ?? '';

        if (!shortKey) {
            for (const char of k) {
                if (shortKey.length < 2) {
                    shortKey += char;
                } else if (char >= 'A' && char <= 'Z') {
                    shortKey += char;
                }
            }
        }

        // Safely resolve collisions (case-insensitive) without appending "undefined"
        let fallbackIndex = shortKey.length;
        let counter = 1;
        while (usedShortKeys.has(shortKey.toLowerCase()) || (shortKey !== k && Object.prototype.hasOwnProperty.call(StylesAttributes, shortKey))) {
            if (fallbackIndex < k.length) {
                shortKey += k[fallbackIndex++];
            } else {
                shortKey = `${shortKey}${counter++}`;
            }
        }

        usedShortKeys.add(shortKey.toLowerCase());
        shortStylesEnum[k] = k;

        const lookup: Record<string, StyleAttributeKey> = {
            [k]: k,
            [k.toLowerCase()]: k,
            [shortKey]: k,
            [shortKey.toLowerCase()]: k,
        };

        shortCss.push({ key: k, shortKey, lookup });

        // Generate full property method
        classMethods += `  ${k}(value?: ValueType["${k}"] | null) {\n    return this.add(ShortStyles.${k}, value);\n  }\n`;

        // Only generate shorthand method if it differs from the full key
        if (shortKey !== k) {
            classMethods += `  ${shortKey}(value?: ValueType["${k}"] | null) {\n    return this.add(ShortStyles.${k}, value);\n  }\n`;
        }
    }

    return { shortCss, shortStylesEnum, classMethods };
};

const dist = path.resolve(__dirname, '../dist', 'src', 'CSS_Props_Keys');
fs.mkdirSync(dist, { recursive: true });

const data = buildShortCss();
const result = data.shortCss.reduce((c, v) => {
    let key = Object.values(v.lookup)[0];
    if (!c.ShortCSS[key]) {
        for (let k in v.lookup)
            c.ShortCSS[k] = v.lookup[k];
    }

    if (!c.ShortStyles[key]) {
        for (let k in v.lookup)
            c.ShortStyles[k] = ` ${v.lookup[k]}`;
    }
    return c;
}, { ShortCSS: {}, ShortStyles: {} })

// 1. Write valid JSON lookup array (or use .json extension)
const jsonPath = path.join(dist, 'validStyles.json');
fs.writeFileSync(jsonPath, JSON.stringify(data, null, 4), 'utf-8');

// 2. If you specifically need validStyles.js as an importable JS/CJS module:
const jsPath = path.join(dist, 'validStyles.js');

fs.writeFileSync(
    jsPath,
    `module.exports = ${JSON.stringify(result, null, 4)};\n`,
    'utf-8'
);

// 3. Optional: Write the generated TypeScript class methods to a .ts file
const tsClassContent = `import { StyleAttributeKey, StyleAttributesMap } from './style-attributes';

export type ValueType = StyleAttributesMap;

export const ShortStyles = ${JSON.stringify(data.shortStylesEnum, null, 2)} as const;

export abstract class BaseStyleBuilder {
  abstract add<K extends StyleAttributeKey>(key: K, value?: ValueType[K] | null): this;

${data.classMethods}}
`;

fs.writeFileSync(path.join(dist, 'BaseStyleBuilder.ts'), tsClassContent, 'utf-8');
