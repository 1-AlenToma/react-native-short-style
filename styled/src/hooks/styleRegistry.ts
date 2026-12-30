import { globalData } from "../theme/ThemeContext";
import globalExtracted from "../globalExtracted";

const listeners = new Set<(latestData: any) => void>();
export const registerDynamicStyles = (styles: any) => {
  globalData.dynamicGeneratedStyle = { ...globalData.dynamicGeneratedStyle, ...styles };
  if (__DEV__) {
    listeners.forEach((fn) => fn(globalData.dynamicGeneratedStyle));
  }
}

export const regDynamicData = (listener: (latestData: any) => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener)
  };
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

          /* if (!Object.prototype.hasOwnProperty.call(currentTarget, key) || !isEqualStyle(currentTarget[key], nextVal)) {
             if (!result) {
               // Lazy copy-on-write: only clone when an actual change is found
               result = { ...base };
             }
             result[key] = nextVal;
           }*/
        }
      }
    }
    //console.log("parsedGStyle", result)
    return result ?? base;
  } catch (e) {
    console.error("readDynamicStyles", e);
    return base;
  }
}


export const GlobalExtracted = readDynamicStyles({}, globalExtracted);