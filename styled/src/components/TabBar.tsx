import {
    Animated,
    PanResponder,
    Platform,
    View as NativeView,
    ScrollView as NativeAcrollView,
    Easing
} from "react-native";
import * as React from "react";

import { View, AnimatedView, Text, TouchableOpacity, ScrollView } from "./ReactNativeComponents";
import {
    ifSelector,
    optionalStyle,
} from "../config";
import { useAnimate, useLocalMemo, useTimer } from "../hooks";

import { MenuChildren, MenuIcon, MouseProps, Size, TabBarProps, TabItemProps, IConProps, CSS_String } from "../Typse";
import StateBuilder from "../States";
import { Icon } from "./Icon";
import { globalData } from "../theme/ThemeContext";
import { Loader } from "./Loader";


type ITabBarContext = {
    onChange: (index: number) => void;
    onMenuChange: (index?: number, menuItemWidth?: number) => void;
    selectedIndex: number;
    lazyLoading: boolean;
    props: TabBarProps;
    animated: Animated.ValueXY;
}
const TabBarContext = React.createContext<ITabBarContext>({} as any)

export class TabView extends React.PureComponent<TabItemProps, {}> {
    render(): React.ReactNode {
        const props = this.props;
        return (
            <View inspectDisplayName="TabView" {...props} css={x => x.joinRight("TabView fl:1 wi:100% he:100% bac-transparent").joinRight(props.css)} />
        )
    }
}

const TabBarMenu = ({ children }: { children: MenuChildren[] }) => {
    const context = React.useContext(TabBarContext);
    const position = context.props.position ?? "Bottom";
    const { locMem, locMemo, memoKey, memKey } = useLocalMemo();



    let menuItems = children.filter(
        x => x && ifSelector(x.props.ifTrue) !== false
    );

    const state = StateBuilder({
        selectedIndex: context.selectedIndex,
        manuItemSize: undefined as Size | undefined,
    }).build()

    let interpolate = locMemo(() => {
        let res = menuItems.map((_, i) => (state.manuItemSize?.width ?? i) * i);
        if (res.length <= 1)
            res = [0, 1];
        return res;
    }, [state.manuItemSize?.width, children.length, menuItems.length]);

    context.onChange = locMem((index) => {
        state.selectedIndex = index;
    })

    state.useEffect(() => {
        context.onMenuChange(undefined, state.manuItemSize.width);
    }, "manuItemSize");

    let header = locMemo(() => ({
        style: optionalStyle(context.props.header?.style),
        textStyle: optionalStyle(context.props.header?.textStyle),
        selectedStyle: context.props.header?.selectedStyle,
        selectedIconStyle: optionalStyle(context.props.header?.selectedIconStyle),
        selectedTextStyle: optionalStyle(context.props.header?.selectedTextStyle),
        menuItemStyle: context.props.header?.menuItemStyle,
        overlayStyle: {
            container: optionalStyle(context.props.header?.overlayStyle?.container),
            content: optionalStyle(context.props.header?.overlayStyle?.content)
        }
    }), context.props.header)

    const getIcon = locMem((icon: IConProps & MenuIcon | undefined, style: any, index: number) => {
        if (!icon)
            return null;
        let IconView = icon.component ?? Icon;
        let iconProps = icon.type ? icon : {}
        let propStyle = icon.props && icon.props.style ? (Array.isArray(icon.props.style) ? icon.props.style : [icon.props.style]) : [];
        const iconStyle = icon.style ? (Array.isArray(icon.style) ? icon.style : [icon.style]) : [];
        let css: CSS_String = x => x.joinLeft(icon.css ?? icon.props?.css).joinRight(state.selectedIndex == index ? header.selectedIconStyle.c : undefined);
        propStyle = [style, ...propStyle, ...iconStyle];

        if (state.selectedIndex == index) {
            propStyle.push(header.selectedIconStyle.o);
        }

        propStyle = optionalStyle(propStyle).o;
        if (state.selectedIndex == index) {
            if (propStyle.color && /(co|color)( )?(\:)/gim.test(header.selectedIconStyle.c))
                delete propStyle.color;
        }

        return (<IconView {...iconProps} {...icon.props} style={propStyle} css={css} />)

    }, header);
    if (menuItems.length <= 1) return null; // its a single View no need to display Menu Header;
    const width = (100 / menuItems.length) + "%";

    let border = (
        <AnimatedView
            css={header.overlayStyle.container.c}
            style={locMemo(() => [
                {
                    backgroundColor: "#e5313a",
                },
                header.overlayStyle.container.o,
                {
                    zIndex: 100,
                    overflow: "visible",
                    borderRadius: 2,
                    height: 3,
                    width: width,
                    transform: [
                        {
                            translateX: context.animated.x.interpolate({
                                inputRange: menuItems.map((_, i) => i),
                                outputRange: interpolate,
                                extrapolate: "clamp"
                            })
                        }
                    ]
                }], context.animated.x, header, interpolate, width)}>
            <View
                onStartShouldSetResponder={locMem(event => false)}
                onTouchStart={locMem(e => {
                    context.onMenuChange(state.selectedIndex);
                })}
                style={locMemo(() => [
                    header.overlayStyle.content.o,
                    {
                        width: "100%",
                        height: "100%"
                    },
                    position != "Top"
                        ? { bottom: "-100%" }
                        : { top: "-100%" }
                ], header, position)}
                css={`bac:yellow bow:1 boc:red bor:1 _overflow op:0.1 _abc ${header.overlayStyle.content.c}`}
            />
        </AnimatedView>
    );

    let selectedStyle: any = locMemo(() => (
        position != "Top"
            ? {
                borderTopWidth: 2,
                borderTopColor: "#ffff2d"
            }
            : {
                borderBottomWidth: 2,
                borderBottomColor: "#ffff2d"
            }), position);
    const menuText: any = locMem({
        alignSelf: "center",
        textTransform: "uppercase",
    });

    return (
        <View css={locMem(x => x.cls("_tabBarMenu").if(position == "Bottom", x => x.boTC(".co-gray300").boTW(.5), x => x.boBC(".co-gray300").boBW(.5)).joinRight(header.style.c), position, header)} style={header.style.o}>
            {position != "Top" ? border : null}
            <View css="_tabBarContainerView bac-transparent">
                {menuItems.map((x, i) => (
                    <TouchableOpacity
                        onLayout={locMem(event => {
                            let item = event.nativeEvent.layout

                            if (!item.width || isNaN(item.width))
                                return;
                            state.manuItemSize = item;

                        })}
                        css={memKey(`${i}MenuStyle`, x => x.baC(".co-transparent").cls("_menuItem").if(state.selectedIndex == i, f => f.joinRight(selectedStyle)).joinRight(header.menuItemStyle)
                            .if(state.selectedIndex == i, f => f.joinRight(header.selectedStyle)), header.menuItemStyle, header.selectedStyle, i, state.selectedIndex)}

                        key={i}
                        onPress={memKey(`${i}menuPress`, () => {
                            // state.selectedIndex = i;
                            context.onMenuChange(i);
                        }, context.onMenuChange)}>
                        {memoKey(`${i}menuIcons`, () => x.props.icon ? getIcon(
                            x.props.icon,
                            {
                                ...menuText,
                                height: i == state.selectedIndex ? 15 : 18,
                                fontSize: i == state.selectedIndex ? 15 : 18
                            }, i
                        ) : null, x.props.icon, state.selectedIndex, i)}
                        {x.props.title ? (
                            <Text
                                style={memoKey(`${i}menuTextStyle`, () => [{ ...menuText }, header.textStyle.o, state.selectedIndex == i ? header?.selectedTextStyle.o : null], header, state.selectedIndex, i)}
                                css={`fos-sm ${state.selectedIndex == i ? header?.selectedTextStyle.o : ""} ${header.textStyle.c}`}>
                                {x.props.title}
                            </Text>
                        ) : null}
                    </TouchableOpacity>
                ))}
            </View>
            {position == "Top" ? border : null}
        </View>
    );
};

export const TabBar = (props: TabBarProps) => {

    const position = props.position ?? "Bottom";
    const { locMem, locMemo } = useLocalMemo();
    const children = locMemo(() => (Array.isArray(props.children) ? props.children : [props.children]).filter(x => x && x.props), props.children);
    const cLength = children.length;
    const visibleChildren = children.filter(
        x => x && ifSelector(x.props.ifTrue) !== false && (x.props.title || x.props.icon)
    );
    const { animate, animateXAsync, currentValue, animating } = useAnimate({ easing: Easing.out(Easing.cubic) });
    const menuAnimation = useAnimate({ easing: Easing.out(Easing.cubic) });
    const temp = {};
    temp[props.selectedTabIndex ?? 0] = true;
    const state = StateBuilder(() => ({
        index: props.selectedTabIndex ?? 0,
        refItem: {
            containerWidth: 0,
            menuItemWidth: 0,
            rItems: children.map(x => { }) as any as MenuChildren[],
            loadedViews: temp,
            startValue: undefined,
            handled: false,
            interpolate: [],
            panResponse: undefined,
        }

    })).ignore("refItem").build();
    const resizeTimer = useTimer(10);
    const getWidth = locMem((index: number, negative?: boolean) => {
        return `${(negative ? "-" : "")}${index * 100}%`;
    });

    const closeThreshold = () => {
        let threshold = props.closeThreshold ?? "30%";
        if (typeof threshold == "string") {
            const percent = parseFloat(threshold.replace(/%/g, "").trim());
            threshold = (state.refItem.containerWidth * percent) / 100;
        }
        return threshold;
    }
    const getInputRange = locMem(() => {
        let item = visibleChildren
            .map((x, i) => {
                return {
                    index: i,
                    value: getWidth(i, i > 0)
                };
            })
        return item;
    }, cLength);

    state.refItem.interpolate = getInputRange();
    const tAnimate = locMem((
        index: number,
        speed?: number,
        fn?: any
    ) => {

        menuAnimation.animateXAsync(
            index,
            undefined,
            animating.isAnimating ? 0 : speed
        );

        animateXAsync(index, fn, animating.isAnimating ? 0 : speed);
    })

    const animateLeft = locMem(async (index: number) => {
        tAnimate(index, undefined, () => {
            state.index = index;
        });
    }, tAnimate)

    let loadChildren = locMem(async (i: number, notAnimated?: boolean) => {
        if (i >= 0 && i < children.length && notAnimated != true) {
            animateLeft(i);
        }
        if (!state.refItem.rItems[i] && children[i]) {
            state.refItem.loadedViews[i] = true;
            if (children[i].props.onLoad)
                children[i].props.onLoad();
        }
    }, cLength, tAnimate)

    const getView = locMem((index, view) => {
        if (props.lazyLoading && !state.refItem.loadedViews[index])
            return props.lazyLoadingEmptyView ?? (<Loader loading={true} text={props.loadingText} />);
        return view;
    }, props.lazyLoading, props.loadingText)

    React.useEffect(() => {
        loadChildren(props.selectedTabIndex ?? 0);
    }, [props.selectedTabIndex]);

    state.useEffect(() => {
        if (state.index !== undefined) {
            props.onTabChange?.(state.index);
            contextValue.onChange?.(state.index);
        }
    }, "index");

    React.useEffect(() => {
        tAnimate(state.index, 0);
    }, [cLength]);

    const assign = locMem(() => {
        const onRelease = (
            evt: any,
            gestureState: any
        ) => {

            if (state.refItem.handled) {
                //  console.warn(state.refItem.handled)
                // tAnimate(state.index, 0);
                return;
            }
            const _closeThreshold = closeThreshold();
            state.refItem.handled = true;
            currentValue.x = undefined;
            menuAnimation.currentValue.x = undefined;
            let newValue = gestureState.dx;
            let diff = newValue - state.refItem.startValue;
            let i = state.index ?? 0;
            let speed = 200;
            menuAnimation.animate.flattenOffset();
            animate.flattenOffset();


            if (Math.abs(diff) > _closeThreshold) {
                if (diff < 0) {
                    if (i + 1 < children.length)
                        loadChildren(i + 1);
                    else tAnimate(i, speed);
                } else {
                    if (i - 1 >= 0) loadChildren(i - 1);
                    else tAnimate(i, speed);
                }
                //  onHide(!visible);
            } else {
                tAnimate(i, speed); // reset to start value
            }
            globalData.activePan = false;
            state.refItem.handled = true;
        };
        state.refItem.panResponse = PanResponder.create({
            onMoveShouldSetPanResponderCapture: (evt, gestureState) => {
                return (Platform.OS === 'web' ? gestureState.numberActiveTouches > 0 : false) && gestureState.dx != 0;
            },
            onMoveShouldSetPanResponder: (evt, gestureState) => {
                if (props.disableSwipe || (props.onSwipe && props.onSwipe() == false))
                    return false;
                const { dx, dy } = gestureState;
                let lng = 20;
                // context.panEnabled &&
                return globalData.panEnabled && (visibleChildren.length > 1 && (dx > lng || dx < -lng));
            },
            onPanResponderGrant: (e, gestureState) => {
                state.refItem.startValue = gestureState.dx;
                state.refItem.handled = false;
                globalData.activePan = true;
                animate.x.setValue(state.index ?? 0);
                menuAnimation.animate.x.setValue(state.index ?? 0);
                animate.extractOffset();
                menuAnimation.animate.extractOffset();
                return true;
            },
            onPanResponderTerminationRequest: (
                ev,
                gus
            ) => {
                // onRelease(ev, gus);
                return true;
            },
            onPanResponderTerminate: onRelease,
            onPanResponderMove: (event, gestureState) => {
                const width = state.refItem.containerWidth || 1;
                const menuWidth = state.refItem.menuItemWidth || 1;
                const dx = gestureState.dx;
                // Dragging left (dx < 0) increases tab index toward next tab (+1)
                animate.x.setValue(-dx / width);
                menuAnimation.animate.x.setValue(-dx / (menuWidth * visibleChildren.length));
                //menuAnimation.animate.extractOffset();
            },
            onPanResponderEnd: onRelease,
            onPanResponderRelease: onRelease
        });
    }, tAnimate);
    assign();




    const contextValue: ITabBarContext = {
        onChange: (index: number) => { },
        onMenuChange: (index?: number, menuItemWidth?: number) => {
            if (index != undefined)
                loadChildren(index);
            else if (menuItemWidth !== undefined) {

                state.refItem.menuItemWidth = menuItemWidth;
                menuAnimation.animateX(state.index);
            }
        },
        props: props,
        lazyLoading: props.lazyLoading ?? false,
        selectedIndex: state.index ?? 0,
        animated: menuAnimation.animate
    };

    const interpolate = state.refItem.interpolate.map(x => x.value);
    const transform = locMemo(() => {
        return interpolate.length > 1 ?
            [
                {
                    translateX: animate.x.interpolate({
                        inputRange: interpolate.map((_, i) => i),
                        outputRange: interpolate,
                        extrapolate: "clamp"
                    })
                }
            ] : undefined;
    }, ...interpolate, animate.x);

    const tabMenu = visibleChildren.length > 1 ? (
        <TabBarContext.Provider value={contextValue}>
            <TabBarMenu children={children} />
        </TabBarContext.Provider>
    ) : null

    return (
        <AnimatedView
            onLayout={locMem(async ({ nativeEvent }) => {
                state.refItem.containerWidth = nativeEvent.layout.width;
                tAnimate(state.index)
            })} css={locMem(x => x.cls("_tabBar").joinRight(props.css), props.css)} style={props.style}>
            {position === "Top" ? (
                tabMenu
            ) : null}
            <AnimatedView
                style={locMemo(() => [
                    {
                        transform: transform,
                        width: "100%"
                    }
                ], animate.x, transform)}
                css={locMem(x => x.cls("_tabBarContainer").width("100%").if(visibleChildren.length <= 1, f => x.minHeight(null).height(null)).joinRight(props.containerViewStyle), props.containerViewStyle, visibleChildren.length)}
                {...state.refItem.panResponse.panHandlers}>
                {children.map((x, i) => (
                    <NativeView
                        style={locMem([{
                            width: '100%',
                            height: '100%',
                            backgroundColor: "transparent"
                        }, props.contentStyle], props.contentStyle)}
                        key={i}>
                        {x.props.head}
                        {!props.disableScrolling && !x.props.disableScrolling ? (
                            <NativeAcrollView
                                style={locMem({
                                    width: "100%",
                                })}
                                contentContainerStyle={locMem(
                                    {
                                        flexGrow: 1,
                                        width: "100%",
                                        maxWidth: "100%"
                                    }
                                )}>
                                {getView(i, x)}
                            </NativeAcrollView>
                        ) : (
                            getView(i, x)
                        )}
                    </NativeView>
                ))}
            </AnimatedView>
            {position !== "Top" ? (
                tabMenu
            ) : null}
            {props.footer}
        </AnimatedView>
    );
}