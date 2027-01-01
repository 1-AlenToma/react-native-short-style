import { Storage, TStorage } from "../config/Storage";
import { ShortCSS } from "../CSS_Props_Keys/validStyles";
import { ValueIdentity, CssIdentifierKey, checkCssIdentifierExist, OS_KEYS, IDENTIFIER_KEYS } from "../config/CSSMethods";
import { tryFunc, checkNumber, checkObject, cleanKey, serilizeCssStyle, hasKeys } from "./CSSTranslateFuncs"
import { Platform } from "react-native";

export const clearCss = (...ids: string[]) => {
  ids.forEach(id => Storage.delete(id))
}

export const clearAll = () => {
  Storage.clear();
}


type TranslatedStyle = Record<string, any> & { important?: Record<string, any> };

const cloneResult = (entry: TranslatedStyle): TranslatedStyle => ({
  ...entry,
  important: { ...entry.important },
});


const resolveFuncClass = (style: any, CSS: Record<string, any>) => {
  if (style && typeof style === "function") {
    style = tryFunc(style, true, true);
    if (style && typeof style === "string")
      style = css_translator(style, CSS, style);
    //console.error("found a func class")
  }

  return style;
}

const resolveClassStyle = (token: any, CSS: Record<string, any>, commingForm?: "CssTranslator" | "internalTranslation" | "userStyle") => {
  const tokenSpec = typeof token === "string" ? ValueIdentity.platform(token, Platform.OS) : token;
  if (!tokenSpec.supprtedPlatForm)
    return "InvalidPlatform";

  const cleanName = tokenSpec.isClassName && tokenSpec.value?.trim().startsWith(".") ? tokenSpec.value.trim().substring(1) : tokenSpec.value?.trim();
  let style = CSS[cleanName] ?? CSS[cleanName.toLowerCase()];
  return style;
};

const objectCacher = new WeakMap<Record<string, any>, TranslatedStyle>();
export const object_translator = (
  style?: TranslatedStyle,
  CSS?: Record<string, any>
): TranslatedStyle => {
  if (!style || typeof style !== "object") return {};
  if (objectCacher.has(style)) return objectCacher.get(style);
  const current: Record<string, any> = {};
  const important: Record<string, any> = {};

  const isWholeImportant = (style as any)["!important"] === true;

  // 1. Check object-level OS flags using OS_KEYS only (exclude "important")
  const hasPlatform = OS_KEYS.some((os) => (style as any)[`!${os}`] === true);
  if (hasPlatform && !(style as any)[`!${Platform.OS}`]) {
    return {};
  }

  for (let [key, value] of Object.entries(style)) {
    // 2. Compare `key` against `!${x}` instead of returning a truthy string
    if (IDENTIFIER_KEYS.some((x) => key === `!${x}`)) continue;

    value = checkObject(checkNumber(value));
    let localChecker = typeof value === "string" ? checkCssIdentifierExist(value, "important") : undefined;
    if (typeof value === "string") {
      let platFormValue = ValueIdentity.platform(value, Platform.OS);
      if (!platFormValue.supprtedPlatForm)
        continue;
      value = resolveClassStyle(platFormValue, CSS) ?? value;
    }

    if (key === "important") {
      if (value && typeof value === "object") {
        Object.assign(important, value);
      }
      continue;
    }

    if (typeof value !== "object" && localChecker?.localExist()) {
      important[key] = localChecker.clear(value);
    } else if (isWholeImportant) {
      important[key] = value;
    } else {
      current[key] = value;
    }
  }
  const result: TranslatedStyle = { ...current, important };
  objectCacher.set(style, result);
  return result;
}

export const css_translator = (
  css?: string,
  styleFile?: Record<string, any>,
  id?: string
): TranslatedStyle => {
  try {
    try {
      if (!css || !css.trim()) return {};
    } catch (e) {
      console.error(e, css)
      return {};
    }

    // 1. Return cloned cache hit if available
    if (id !== undefined && Storage.has(id)) {
      return cloneResult(Storage.get(id));
    }
    if (!styleFile && TStorage.has(css)) {
      return cloneResult(TStorage.get(css));
    }

    const CSS = styleFile ?? {};
    const items = ValueIdentity.splitCss(css) ?? [];
    const gChecker = checkCssIdentifierExist(css, "important")
    const globalImportant = gChecker.globalExist();
    if (globalImportant)
      css = gChecker.clearGlobal(css)
    const cssItem: Record<string, any> = {};
    const important: Record<string, any> = {};

    for (const rawToken of items) {
      const token = rawToken?.trim();
      if (!token || IDENTIFIER_KEYS.some(x => `!${x}` === token)) {
        continue
      };

      const localImportant = checkCssIdentifierExist(token, "important").localExist()
      // 2. Check if token matches a class/rule in `styleFile`
      let style = resolveClassStyle(token, CSS, "CssTranslator");
      if (style === "InvalidPlatform")
        continue;

      // 3. Otherwise parse as a key-value utility rule (e.g., "wi-100", "co-red-!important")
      if (style === undefined && ValueIdentity.has(token)) {
        const kValue = ValueIdentity.keyValue(token, Platform.OS);
        if (!kValue.supprtedPlatForm)
          continue; // ignore as we are not in the right platform
        const isRuleImportant = globalImportant || Boolean(kValue.important);
        const target = isRuleImportant ? important : cssItem;

        let value = kValue.isClassName
          ? kValue.value
          : checkObject(checkNumber(kValue.value));

        if (typeof value === "string" && /(undefined|null)/i.test(value)) {
          value = null;
        } else if (kValue.isClassName) {
          const classRef = resolveClassStyle(kValue, CSS, "CssTranslator");
          if (!classRef) continue; // Unused class reference in this context
          value = typeof classRef === "object" ? Object.values(classRef)[0] : classRef;
        }

        const propName = ShortCSS[kValue.key] ?? ShortCSS[kValue.key.toLowerCase()];

        if (!kValue.isClassName || propName) {
          if (!propName && __DEV__) {
            console.warn(kValue, value, "not found in react-native style props, but we will still add it");
          }
          target[propName ?? kValue.key] = value;
          continue;
        }

        style = value;
      }

      if (typeof style === "function")
        style = resolveFuncClass(style, styleFile);

      // 4. Recursively translate nested string rules and merge cleanly
      if (style && typeof style === "string") {
        style = css_translator(style, styleFile, style);
      }

      if (style && typeof style === "object") {
        const { important: subImportant, ...restStyle } = style;
        Object.assign(important, subImportant);

        if (globalImportant || localImportant) {
          Object.assign(important, restStyle);
        } else {
          Object.assign(cssItem, restStyle);
        }
      }
    }


    const result: TranslatedStyle = ({ ...cssItem, important: important });

    if (!hasKeys(result.important))
      delete result.important
    if (id !== undefined) {
      Storage.set(id, cloneResult(result));
    } else if (!styleFile) {
      TStorage.set(css, cloneResult(result));
    }
    //console.log("trnslating cSS", css, "to", result)
    return result;
  } catch (e) {
    console.error("css translator error", css, e);
    throw e;
  }
};
