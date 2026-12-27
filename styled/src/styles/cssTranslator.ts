import { Storage, TStorage } from "../config/Storage";
import { StylesAttributes, ShortCSS } from "./validStyles";
import { ValueIdentity } from "../config/CSSMethods";
import { tryFunc, checkNumber, checkObject, cleanKey, serilizeCssStyle, hasKeys } from "./csstranslateFuncs"

let styleKeys = [...StylesAttributes]

let shortCss: (any[] | undefined) = undefined;
const buildShortCss = () => {
  if (shortCss) return shortCss;
  shortCss = [];
  let keyExceptions: any = {
    marginBlock: "maBl",
    paddingBlock: "paBl",
    borderBlockColor: "boBCo",
    borderCurve: "boCu",
    direction: "dir",
    marginHorizontal: "maHo",
    shadowOffset: "shadowOffset",
    fontStyle: "fontStyle"
  };

  let className = "";
  for (let k of styleKeys) {
    let shortKey: string | null = null;
    if (keyExceptions[k])
      shortKey = keyExceptions[k];
    else
      for (let s of k) {
        if (!shortKey) {
          shortKey = s;
          continue;
        }
        if (shortKey.length == 1) {
          shortKey += s;
          continue;
        }
        if (s === s.toUpperCase()) shortKey += s;
      }
    while (shortCss.find(x => x[shortKey])) {
      shortKey += k[shortKey.length];
    }
    let item = { key: k };
    item[k] = k;
    item[k.toLowerCase()] = k;
    item[shortKey.toLowerCase()] = k;
    className += `${k}(value?: ValueType["${k}"] | null) {
        return this.add(ShortStyles.${k}, value);
     }\n`
    className += `${shortKey}(value?: ValueType["${k}"] | null) {
        return this.add(ShortStyles.${k}, value);
     }\n`
    shortCss.push(item);
  }

  console.dir(shortCss)
  // console.error([shortCss].niceJson());
  return shortCss;
};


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
    style = tryFunc(style, true);
    if (style && typeof style === "string")
      style = css_translator(style, CSS);
    console.error("found a func class")
  }

  return style;
}

const resolveClassStyle = (token: string, CSS: Record<string, any>, commingForm: "CssTranslator" | "internalTranslation" | "userStyle") => {
  const cleanName = ValueIdentity.isClass(token) ? token.trim().substring(1) : token?.trim();
  let style = CSS[cleanName] ?? CSS[cleanName.toLowerCase()];

  return resolveFuncClass(style, CSS);
};

const copyStyleProps = (
  source: Record<string, any>,
  target: Record<string, any>
) => {
  for (const key of Object.keys(source)) {
    // Skip numeric indices (e.g., "0", "1") from CSSStyleDeclaration
    if (!Number.isNaN(Number(key)) || key === "hasCls") continue;

    const value = source[key];
    // Skip functions/methods on CSSStyleDeclaration (like getPropertyValue)
    if (typeof value !== "function") {
      target[key] = value;
    }
  }
};

export const resolveCls = (
  style: Record<string, any>,
  CSS: Record<string, any>,
  commingForm: "CssTranslator" | "internalTranslation" | "userStyle"
): Record<string, any> => {
  if (!style || typeof style !== "object") {
    return style;
  }



  var parsedStyle: Record<string, any> = {};
  const mergedImportant: Record<string, any> = {};

  const parseLevel = (
    current: Record<string, any>,
    target: Record<string, any>
  ) => {
    for (const key in current) {
      if (!Number.isNaN(Number(key))) continue;
      let value = current[key];
      if (typeof value === "function") {
        value = resolveFuncClass(value, CSS);

      }
      if (key === "!important")
        continue;
      if (key === "important" && value && typeof value === "object") {
        // Redirect all nested 'important' levels into the single mergedImportant object
        parseLevel(value, mergedImportant);
      } else if (current.hasCls && value === "_cls") {
        let cls = resolveClassStyle(key, CSS, commingForm);
        if (cls && typeof cls === "object") {
          // Safely copy instead of Object.assign(target, cls)
          copyStyleProps(cls, target);
        } else // mabe be keyValue 
        {
          cls = css_translator(key, CSS);
          if (cls && typeof cls === "object")
            copyStyleProps(cls, target);
        }
      } else {
        if (value && typeof value == "string" && value.trim().endsWith("!important"))
          mergedImportant[key] = value.replace(/(\-)?!important/gi, "").trim();
        else
          if (key !== "important")
            target[key] = value;
      }
    }
  };
  if (!style.hasCls && !style.important?.hasClas)
    return parsedStyle = style;
  else {
    // Start at the root, writing regular properties to parsedStyle
    parseLevel(style, parsedStyle);
  }

  // Only attach 'important' to parsedStyle if any important properties existed
  if (hasKeys(mergedImportant)) {
    parsedStyle.important = mergedImportant;
  }
  if (parsedStyle.hasCls !== undefined)
    delete parsedStyle.hasCls;
  if (parsedStyle.important?.hasCls !== undefined)
    delete parsedStyle.important?.hasCls;
  /* if (parsedStyle.important)
     console.info("parsedStyle:", style, "To:", parsedStyle)*/
  return parsedStyle;
};



const css_translator = (
  css?: string,
  styleFile?: Record<string, any>,
  id?: string
): TranslatedStyle => {
  try {

    if (!css || !css.trim()) return {};

    // 1. Return cloned cache hit if available
    if (id !== undefined && Storage.has(id)) {
      return cloneResult(Storage.get(id));
    }
    if (!styleFile && TStorage.has(css)) {
      return cloneResult(TStorage.get(css));
    }

    const CSS = styleFile ?? {};
    const items = ValueIdentity.splitCss(css) ?? [];
    const globalImportant = /(^|[^-])!important\b/.test(css);

    const cssItem: Record<string, any> = {};
    const important: Record<string, any> = {};

    for (const rawToken of items) {
      const token = rawToken?.trim();
      if (!token || token === "!important") {
        continue
      };
      // 2. Check if token matches a class/rule in `styleFile`
      let style = resolveClassStyle(token, CSS, "CssTranslator");

      // 3. Otherwise parse as a key-value utility rule (e.g., "wi-100", "co-red-!important")
      if (style === undefined && ValueIdentity.has(token)) {
        const kValue = ValueIdentity.keyValue(token);
        const isRuleImportant = globalImportant || Boolean(kValue.important);
        const target = isRuleImportant ? important : cssItem;

        let value = kValue.isClassName
          ? kValue.value
          : checkObject(checkNumber(kValue.value));

        if (typeof value === "string" && /(undefined|null)/i.test(value)) {
          value = undefined;
        } else if (kValue.isClassName) {
          const classRef = resolveClassStyle(value, CSS, "CssTranslator");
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
        style = css_translator(style, styleFile);
      }



      if (style && typeof style === "object") {
        style = resolveCls(style, CSS, "CssTranslator");
        const { important: subImportant, ...restStyle } = style;
        Object.assign(important, subImportant);

        if (globalImportant) {
          Object.assign(important, restStyle);
        } else {
          Object.assign(cssItem, restStyle);
        }
      }
    }

    const result: TranslatedStyle = { ...cssItem, important };
    if (!hasKeys(result.important))
      delete result.important
    if (id !== undefined) {
      Storage.set(id, cloneResult(result));
    } else if (!styleFile) {
      TStorage.set(css, cloneResult(result));
    }

    return result;
  } catch (e) {
    console.error("css translator error", css, e);
    throw e;
  }
};


export default css_translator;
