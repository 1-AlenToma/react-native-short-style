import { ThemeContext, globalData, InternalThemeContext, StyleContext } from "./ThemeContext";
import * as React from "react";
import { IThemeContext, Rule } from "../Typse";
import { useCurrentTheme } from "../config";
import { AlertView, ToastView } from "../components";
import { Platform, View as NativeView } from "react-native";
import { parseSelector } from "../config/CssSelectorParser";
import { useLocalMemo, GlobalExtracted, readDynamicStyles, useLocalRef, regDynamicData } from "../hooks";


const StaticView = () => {
    const [, forceUpdate] = React.useState(0);

    React.useLayoutEffect(() => {
        const unsub = globalData.portals.subscribe(() => {
            forceUpdate(x => (x + 1 < 1000 ? x + 1 : 0));
        });
        // Catch any portal added before StaticView's layout effect ran
        if (globalData.portals.totalItems > 0) {
            forceUpdate(x => (x + 1 < 1000 ? x + 1 : 0));
        }
        return unsub;
    }, []);

    return (
        <>
            {globalData.portals.keys.map(key => (
                <React.Fragment key={key}>
                    {globalData.portals.elems.get(key)?.children}
                </React.Fragment>
            ))}
        </>
    );
};



// To Do later, preparse rules on render by babel script. this will simplify and make per faster
function useParseStyles(obj: Record<string, any>, selectedIndex: number): Rule[] {
    const parsedTheme = React.useRef({}).current;
    const parsedThemeObject = React.useRef<any>();
    if ((!parsedTheme[selectedIndex] || __DEV__ || obj !== parsedThemeObject.current) && obj) {
        parsedThemeObject.current = obj;
        parsedTheme[selectedIndex] = Object.entries(obj).map(([selector, style]) => ({
            selectors: selector.split(",").map((s) => s.trim()),
            parsedSelector: selector.split(",").map(x => parseSelector(x.trim())),
            style,
        }));
    }
    return parsedTheme[selectedIndex];
}


const ThemeInternalContainer = ({ children }: any) => {
    const containerSize = React.useRef({ height: 0, width: 0, y: 0, x: 0 }).current;
    const { locMem, locMemo } = useLocalMemo();

    const contextValue = locMemo(() => ({
        containerSize: () => containerSize
    }));

    return (
        <InternalThemeContext.Provider value={contextValue}>
            <NativeView onLayout={locMem((event) => {
                if (Platform.OS !== "web") {
                    event.target.measure(
                        (x, y, width, height) => {
                            containerSize.height = height;
                            containerSize.width = width;
                            containerSize.y = y;
                            containerSize.x = x;
                            globalData.containerSize = { ...containerSize };
                        },
                    );
                } else {
                    containerSize.height = event.nativeEvent.layout.height;
                    containerSize.width = event.nativeEvent.layout.width;
                    containerSize.y = event.nativeEvent.layout.y;
                    containerSize.x = event.nativeEvent.layout.x;
                    globalData.containerSize = { ...containerSize };
                }
            })} style={locMem({
                backgroundColor: "transparent",
                flex: 1,
                width: "100%",
                height: "100%"
            })}>
                <StaticView />
                <ToastView />
                <AlertView />
                <NativeView style={locMem({
                    width: "100%",
                    height: "100%",
                    zIndex: 1
                })}>
                    {children}
                </NativeView>
            </NativeView>
        </InternalThemeContext.Provider>
    )
}


export const ThemeContainer = (props: IThemeContext & { children: any }) => {

    globalData.useHook("window").on(() => props.triggerAppUpdateOnWindowResize === true);
    // globalData.useBind("dynamicGeneratedStyle");
    const [injectedStyles, setInjectedStyles] = React.useState<any>(); // this is only internal for demo

    const extraStyles = React.useMemo(() => {
        return ({ ...GlobalExtracted, ...injectedStyles })
    }, [injectedStyles]);


    React.useEffect(() => {
        let events = globalData.appStart();
        if (props.storage)
            globalData.storage = props.storage as any;
        return () => events.forEach(x => x?.remove?.());
    }, []);

    if (props.storage && globalData.storage !== props.storage)
        globalData.storage = props.storage;

    if (globalData.themeIndex !== props.selectedIndex)
        globalData.themeIndex = props.selectedIndex;

    if (!globalData.icons)
        globalData.icons = props.icons;

    const theme = useCurrentTheme(props, extraStyles);
    const rules = useParseStyles(theme, props.selectedIndex);
    return (
        <StyleContext.Provider value={{ rules: rules ?? [], path: [], parent: undefined }}>
            <ThemeContext.Provider value={{
                ...props, systemThemes: theme, injectStyle: (item: object) => {
                    if (item !== injectedStyles)
                        setInjectedStyles(item)
                }
            }}>
                <ThemeInternalContainer>
                    {props.children}
                </ThemeInternalContainer>
            </ThemeContext.Provider>
        </StyleContext.Provider>

    )

}

