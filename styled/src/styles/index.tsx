import React, { useEffect, useRef } from "react";
import {
    View as RNView,
    Text as RNText,
    TouchableOpacity,
    TouchableWithoutFeedback as RNTouchableWithoutFeedback,
    TouchableNativeFeedback as RNTouchableNativeFeedback,
    Platform,
} from "react-native";
import { globalData, StyleContext, ThemeContext } from "../theme/ThemeContext";
import { CSSProps, CSSStyle } from "../CSS/CSSStyle";
import { ifSelector, newId, refCreator, setRef, ValueIdentity, flatStyle } from "../config";
import { NestedStyleSheet, CssStyleSheet, css_translator } from "../CSS";
import { IParent, StyleContextType } from "../Typse";
import { useStyled, PositionContext } from "../hooks/useStyle";
import { useLocalRef } from "../hooks/useLocalRef";
import { useLocalMemo } from "../hooks/useLocalMemo";
import { hasChildrenAttribute, retainParentSnapshot, retainStyleContextValue } from "./StyleContextMemo";

export class CMBuilder {
    __name: string;
    __View: any;
    constructor(name: string, view: any) {
        this.__name = name;
        this.__View = view;
        //  console.log(view)
    }

    setRef(cRef: any, c: any, currentRef: { current: any }) {
        if (c === null || cRef == undefined)
            return;
        if (c === currentRef.current) {
            return;
        }
        try {
            setRef(cRef, c);
        } catch (e) {
            console.error(e)
        } finally {
            currentRef.current = c;
        }
    }

    fn(useMem: boolean) {
        return refCreator(useMem, this.render.bind(this), this.__name, this.__View, this.compaire);
    }

    compaire(prev, next) {
        prev = prev ?? {};
        next = next ?? {};
        for (let key in next) {
            let a = prev[key];
            let b = next[key];

            if (key == "css" && a !== b) {
                if (typeof b == "function")
                    b = b(new CSSStyle()).toString();
                if (typeof a == "function")
                    a = a(new CSSStyle()).toString();
            }

            if (key == "ifTrue" && typeof a == "function" && a !== b) {
                if (typeof b == "function")
                    b = ifSelector(b)
                if (typeof a == "function")
                    a = ifSelector(a)
            }

            if (a !== b) {
                //console.log(this.__name, key, a, b)
                return false; // props changed

            }
        }
        return true;
    }


    render({ children, variant, style, css, ifTrue, __classNames, ...props }: CSSProps<any>, ref: any) {
        ifTrue = ifTrue !== undefined ? ifSelector(ifTrue) : undefined;
        let internalProps = Object.assign({}, props);
        const id = useLocalRef(newId);
        const context = React.useContext(StyleContext);
        const themeContext = React.useContext(ThemeContext);
        const positionContext = React.useContext(PositionContext);
        const myref = React.useRef(null);
        const { locMemo, memKey } = useLocalMemo();
        const previousParentSnapshot = useRef<IParent | undefined>(undefined);
        const previousStyleContextValue = useRef<StyleContextType | undefined>(undefined);

        const CM = this.__View;
        const isSingleChildTouchable = CM === RNTouchableWithoutFeedback || CM === RNTouchableNativeFeedback;
        const childrenArray = React.Children.toArray(children).filter(Boolean);
        let childTotal = 0;
        const isTextWeb = CM.displayName === "Text" && Platform.OS === "web";
        const _css = locMemo(() => (typeof css == "function" ? css(new CSSStyle()).toString() : css), css);
        // Memoized values
        const classNames = locMemo(() => {
            const str = `${__classNames ?? _css ?? ""}`;
            const cls = ValueIdentity.getClasses(str.trim(), Platform.OS, themeContext.systemThemes);
            return cls
        }, _css, themeContext.systemThemes, __classNames);
        const className = locMemo(() => classNames.join(" "), classNames);
        const dataSet = __DEV__ && Platform.OS === "web" && _css
                ? { css: "__DEV__ CSS:" + _css, type: this.__name, classNames: className }
                : undefined;

        if (isTextWeb) {
            globalData.useHook("activePan");
        }

        const current = variant ? `${this.__name}.${variant}` : this.__name;
        const fullPath = locMemo(() => [...context.path, current], context.path, current);

        let componentParent = new IParent();
        componentParent.index = positionContext.index ?? 0;
        componentParent.classPath = classNames;
        componentParent.type = this.__name;
        componentParent.props = { className, type: this.__name, ...internalProps, children };
        context.parent?.reg(this.__name, componentParent.index);
        componentParent.classPath.forEach((x: string) => context.parent?.reg(x, componentParent.index));
        // Parent info
        componentParent.parent = context.parent;
        let canReuseParent = true;


        const regChild = (child: any, idx: number) => {
            const childProps = child.props ?? {};
            let typeName: string =
                (child.type as any)?.__name ||
                (child.type as any)?.displayName ||
                (child.type as any)?.name ||
                "unknown";

            if (typeName.startsWith("Styled(")) {
                typeName = typeName.replace(/((Styled)|(\()|(\)))/gi, "");
            }

            classNames.forEach((x) => componentParent.reg(x, idx));
            componentParent.reg(typeName, idx);

            const childDisplayName = (child.type as any)?.displayName;
            const isStyledChild =
                typeof childDisplayName === "string" &&
                childDisplayName.startsWith("Styled(");
            if (!isStyledChild) {
                canReuseParent = false;
                return typeName;
            }

            const childCss = childProps.css;
            const childClassNames = childProps.__classNames;
            const canResolveClasses =
                (childCss === undefined || childCss === null || typeof childCss === "string") &&
                (childClassNames === undefined || childClassNames === null || typeof childClassNames === "string");

            if (!canResolveClasses) {
                canReuseParent = false;
            } else {
                const childClasses = ValueIdentity.getClasses(
                    `${childCss ?? ""} ${childClassNames ?? ""}`.trim(),
                    Platform.OS,
                    themeContext.systemThemes
                );
                childClasses.forEach(childClass => componentParent.reg(childClass, idx));
            }

            return typeName;
        };

        const cloneChild = (children: React.ReactNode): React.ReactNode[] => {
            const queue = React.Children.toArray(children);
            const result: React.ReactNode[] = [];
            let idx = 0;
            let fragmentDatas = [] as { key: any, childs: any[] }[];

            while (queue.length > 0 || fragmentDatas.length > 0) {
                const frag = fragmentDatas[fragmentDatas.length - 1];
                const child = frag ? frag.childs.shift() : queue.shift();
                if (frag && frag.childs.length === 0) {
                    fragmentDatas.pop();
                }


                if (React.isValidElement(child)) {
                    if (child.type === React.Fragment) {
                        const fragmentChildren = React.Children.toArray((child.props as any).children);
                        if (child.key)
                            fragmentDatas.push({ key: child.key, childs: fragmentChildren });
                        else
                            queue.unshift(...fragmentChildren); // insert at front to preserve order
                        continue;
                    }

                    regChild(child, idx);

                    const childKey = `styled-child-${frag?.key ?? ''}:${child.key ?? idx}`;
                    if (isSingleChildTouchable)
                        result.push(child);
                    else
                        result.push(
                            <PositionContext.Provider key={`styled-wrapper-${childKey}`} value={memKey(`${idx}${id}`, { index: idx, parentId: id })}>
                                {child}
                            </PositionContext.Provider>
                        );

                } else {
                    if (typeof child !== "string" && typeof child !== "number") {
                        canReuseParent = false;
                    }
                    result.push(child); // non-element nodes
                }

                idx++;
                childTotal++;
            }

            return result;
        };


        const mappedChildren = cloneChild(childrenArray)
        const renderedChildren =
            mappedChildren.length === 1
                ? mappedChildren[0]
                : mappedChildren.length > 1
                    ? mappedChildren
                    : null;
        componentParent.total = context.parent?.total ?? childTotal

        const parentSnapshot = retainParentSnapshot(
            previousParentSnapshot.current,
            componentParent,
            canReuseParent,
            hasChildrenAttribute(context.rules)
        );
        componentParent = parentSnapshot;
        const styleContextValue = retainStyleContextValue(
            previousStyleContextValue.current,
            context.rules,
            fullPath,
            componentParent
        );
        useEffect(() => {
            previousParentSnapshot.current = parentSnapshot;
            previousStyleContextValue.current = styleContextValue;
        }, [parentSnapshot, styleContextValue]);

        const [{ important: subImportant, ...rest }] = useStyled(
            id,
            context,
            this.__name,
            componentParent.index,
            componentParent.total,
            variant,
            componentParent,
            themeContext.systemThemes
        );

        let cssStyle = {
            ...(locMemo(() => {
                if (!_css || _css.trim().length === 0) return undefined;
                return css_translator(_css, themeContext.systemThemes);
            }, _css, themeContext.systemThemes) ?? {} as any)
        };






        //**
        // style.important override cssStyle and cssStyle.important override the style.important
        // and style tag override all */
        if (subImportant) {
            cssStyle = Object.assign(cssStyle, subImportant);
        }
        if (cssStyle.important) {
            Object.assign(cssStyle, cssStyle.important)
            delete cssStyle.important;
        }

        let styles = (Array.isArray(style)
            ? [rest, cssStyle, ...style]
            : [rest, cssStyle, style]
        ).filter(Boolean);

        if (isTextWeb && globalData.activePan) {
            styles.push({ userSelect: "none" });
        }

        const nativeComponent = (
            <CM
                dataSet={dataSet}
                {...internalProps}
                ref={ref ? (c) => {
                    this.setRef(ref, c, myref);
                } : undefined}
                style={styles}
                children={renderedChildren} />
        );
        const singleChildPosition = isSingleChildTouchable && mappedChildren.length === 1
            ? memKey(`0${id}`, { index: 0, parentId: id })
            : undefined;

        if (ifTrue == false)
            return null;

        if (props.logGeneratedCSS && __DEV__)
            console.info(`generated log for:`, props.logGeneratedCSS.logIdentifier, "generatedStyles:", styles);

        // good to detect errors in style
        /*const hasBadStyle = (styleInput) => {
            if (!styleInput) return false;
            if (Array.isArray(styleInput)) return styleInput.some(hasBadStyle);
            if (typeof styleInput === 'object') {
                return Object.keys(styleInput).some(
                    (key) => key.includes('co-transparent') || key.includes(':')
                );
            }
            return false;
        };

        if (hasBadStyle(styles)) {
            console.warn('Found malformed style:', {
                styles,
                cssStyle,
                fullPath,
                componentParent,
                props
            });
            console.trace(); // Prints the exact component call stack
        }*/

        return (
            <StyleContext.Provider value={styleContextValue}>
                {singleChildPosition
                    ? <PositionContext.Provider value={singleChildPosition}>{nativeComponent}</PositionContext.Provider>
                    : nativeComponent}
            </StyleContext.Provider>
        );
    }

}