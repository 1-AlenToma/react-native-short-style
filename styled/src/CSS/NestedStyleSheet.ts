import * as ReactNative from "react-native";
import { CSSStyle, CSSStyleSheetStyle } from "./CSSStyle";
import { internalTranslation, tryFunc } from "./CSSTranslateFuncs"

type NamedStyles<T> = { [P in keyof T]: ReactNative.ViewStyle | ReactNative.TextStyle | ReactNative.ImageStyle | string | ((x: CSSStyleSheetStyle) => CSSStyle) };

const validKeys = (key: string) => {
  if (key.startsWith("."))
    throw `style key(${key}) cannot start with ${key[0]}`;

  if (key.startsWith("#"))
    console.warn(`style key(${key}) cannot start with ${key[0]}`);
}
const PARSED_FLAG = '__NestedStyleSheetParsed';

const parseStyleString = (str: string): Record<string, string> =>
  Object.fromEntries(
    [
      ...str
        .replace(/\/\*[\s\S]*?\*\//g, "") // Strip /* comments */
        .matchAll(/([^{}]+)\{([^{}]+)\}/g),
    ].map(([, sel, body]) => [
      sel.trim(),
      body.trim().replace(/\s+/g, " "),
    ])
  );
export class NestedStyleSheet {
  /**
   * Creates theme rules keyed by class names or component selectors.
   * Define class keys without a leading dot (for example, `card`) and apply
   * them to a component with `.card` in its `css` prop.
   */
  static create<T extends NamedStyles<T> | NamedStyles<any> | (string & {})>(obj: (T & NamedStyles<any> | (string & {}))): { [key: string]: number } {
    let oItem: any = typeof obj === "string" ? parseStyleString(obj) : obj;
    if (!oItem || (oItem as any)[PARSED_FLAG] === true) {
      return obj as any;
    }
    oItem = { ...oItem }
    let keysItems = Object.keys(obj);
    while (keysItems.length > 0) {
      let key = keysItems.shift();
      validKeys(key);
      let value = oItem[key];
      delete oItem[key];
      key = key.replace(
        /\s*(\*=|~=|\^=|\$=|\|=|[>:,|!^~,$*]|=)\s*/g,
        (_, operator, index) => {

          let f = typeof index == "number" && key.charAt(index - 2);
          let s = typeof index == "number" && key.charAt(index + 1);
          // only add spaces around combinators like >, +, ~
          const needsSpace = [">", "~=", "*=", "^=", "|=", "$=", "!=", "=", "*"].includes(operator);
          return needsSpace ? (`${f !== " " ? " " : ""}${operator}${s !== " " ? " " : ""}`) : operator;
        }
      ).trim();

      if (value && typeof value == "string")
        value = value.trim();


      if (value && typeof value == "function") {
        value = tryFunc(value);
      }

      if (value && value instanceof CSSStyleSheetStyle) {
        let eqs = value.getEqs(key);
        oItem[key] = value = tryFunc(value, true)
        for (let v of eqs) {
          if (!oItem[v.key]) {
            oItem[v.key] = v.css;
            keysItems.push(v.key);
          }
        }
      }

      if (value && typeof value == "function") {
        value = tryFunc(value, true);
      }

      oItem[key] = value;
    }

    for (let k in oItem) {
      let value = oItem[k];
      if (value && typeof value === "string") {

        oItem[k] = internalTranslation(value, k);
      }
    }

    Object.defineProperty(oItem, PARSED_FLAG, {
      value: true,
      enumerable: false,
      configurable: false,
    });
    //console.log("parsed nestedStyleSheet", oItem)
    return oItem;
  }
};

