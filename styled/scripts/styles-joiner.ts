import fs from "fs";
import path from "path";
import { transformFileSync } from "@babel/core";
import styleTransformer from "../babel-style-transformer";
import { defaultTheme, ComponentsStyles } from "../src/theme/DefaultStyle";

let serilizeTheme = undefined;
export const themeStyle = () => {
    if (serilizeTheme)
        return serilizeTheme;
    let style: any = {};
    for (let key in defaultTheme) {
        let value = defaultTheme[key];
        let key0 = key;
        let key1 = key.split("").filter((x, i) => i <= 1 || x == x.toUpperCase()).join("").toLocaleLowerCase();
        if (typeof value === "object") {
            for (let sKey in value) {
                let o = {};
                o[key] = value[sKey];
                if (typeof value[sKey] === "object")
                    o = value[sKey];
                style[`${key0}-${sKey}`] = o;
                style[`${key1}-${sKey}`] = o;
            }
        }
    }

    serilizeTheme = style;
    return style;
}

export function readDynamicStyles(
    prevData: Record<string, any> | undefined,
    ...batches: Record<string, any>[]
): Record<string, any> {
    const base = prevData ?? {};

    try {
        let result: Record<string, any> | null = null;

        for (let i = 0; i < batches.length; i++) {
            const batch = batches[i];
            if (!batch || typeof batch !== "object") continue;

            const batchKeys = Object.keys(batch);
            for (let j = 0; j < batchKeys.length; j++) {
                const styles = batch[batchKeys[j]];
                if (!styles || typeof styles !== "object") continue;

                const styleKeys = Object.keys(styles);
                for (let k = 0; k < styleKeys.length; k++) {
                    const key = styleKeys[k];
                    const nextVal = styles[key];
                    const currentTarget = result ?? base;

                    if (currentTarget[key] !== nextVal) {
                        if (!result)
                            result = { ...base };
                        result[key] = nextVal;
                    }
                }
            }
        }
        return result ?? base;
    } catch (e) {
        console.error("readDynamicStyles", e);
        return base;
    }
}

const dist = path.resolve(__dirname, "../dist");
const generatedFilePath = path.join(dist, "src", "globalExtracted.js");
delete require.cache[require.resolve(generatedFilePath)];
const generatedStyles = require(generatedFilePath).default;
const key = "style-joiner.ts";
let data = { ...generatedStyles }
let subData = { ...themeStyle(), ...ComponentsStyles };
data[key] = subData;
data = readDynamicStyles({}, data);
const jsContent = `"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = ${JSON.stringify(data, null, 2)};
`;
fs.writeFileSync(generatedFilePath, jsContent, "utf8")