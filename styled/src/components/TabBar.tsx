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
import { ifSelector, optionalStyle } from "../config";
import { useAnimate, useLocalMemo, useTimer } from "../hooks";
import { ReAnimatedView, ReAnimatedExists, getReanimatedData } from "./SmartAnimatedView";

import { MenuChildren, MenuIcon, MouseProps, Size, TabBarProps, TabItemProps, IConProps, CSS_String } from "../Typse";
import StateBuilder from "../States";
import { Icon } from "./Icon";
import { globalData } from "../theme/ThemeContext";
import { Loader } from "./Loader";
import { TabBarMenu, TabView, TabBarContext, ITabBarContext } from "./TabBarComponents";

const StandardTabBar = (props: TabBarProps) => {
    const position = props.position ?? "Bottom";
    const { locMem, locMemo } = useLocalMemo();
    const children = locMemo(
        () => (Array.isArray(props.children) ? props.children : [props.children]).filter(x => x && x.props),
        props.children
    );
    const cLength = children.length;
    const visibleChildren = children.filter(
        x => x && ifSelector(x.props.ifTrue) !== false && (x.props.title || x.props.icon)
    );

    const { animate, animateXAsync, currentValue, animating } =
        useAnimate({
            easing: Easing.out(Easing.cubic),
            useNativeDriver: false
        });
    const menuAnimation = useAnimate({ easing: Easing.out(Easing.cubic) });

    const temp: Record<number, boolean> = {};
    temp[props.selectedTabIndex ?? 0] = true;

    const state = StateBuilder(() => ({
        index: props.selectedTabIndex ?? 0,
        containerWidth: 0,
        refItem: {
            menuItemWidth: 0,
            rItems: children.map(() => { }) as any as MenuChildren[],
            loadedViews: temp,
            startValue: undefined as number | undefined,
            handled: false,
            panResponse: undefined as any,
        },
    })).ignore("refItem").build();
    const resizeTimer = useTimer(500);


    const closeThreshold = () => {
        let threshold = props.closeThreshold ?? "30%";
        if (typeof threshold == "string") {
            const percent = parseFloat(threshold.replace(/%/g, "").trim());
            return (state.containerWidth * percent) / 100;
        }
        return threshold;
    };

    const pixelOffsets = locMemo(() => {
        const w = state.containerWidth || 1;
        return visibleChildren.map((_, i) => (i === 0 ? 0 : -i * w));
    }, visibleChildren.length, state.containerWidth);

    const tAnimate = locMem(
        (index: number, speed?: number, fn?: any) => {
            menuAnimation.animateXAsync(index, undefined, animating.isAnimating ? 0 : speed);
            animateXAsync(index, fn, animating.isAnimating ? 0 : speed);
        },
        animateXAsync,
        menuAnimation.animateXAsync
    );

    const animateLeft = locMem(
        async (index: number) => {
            tAnimate(index, undefined, () => {
                state.index = index;
            });
        },
        tAnimate
    );

    const loadChildren = locMem(
        async (i: number, notAnimated?: boolean) => {
            if (i >= 0 && i < children.length && notAnimated !== true) {
                animateLeft(i);
            }
            if (!state.refItem.rItems[i] && children[i]) {
                state.refItem.loadedViews[i] = true;
                if (children[i].props.onLoad) children[i].props.onLoad();
            }
        }, cLength, tAnimate);

    const getView = locMem(
        (index: number, view: any) => {
            if (props.lazyLoading && !state.refItem.loadedViews[index])
                return props.lazyLoadingEmptyView ?? <Loader loading={true} text={props.loadingText} />;
            return view;
        },
        props.lazyLoading,
        props.loadingText
    );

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
    }, [cLength, state.containerWidth]);

    const assign = locMem(() => {
        const onRelease = (evt: any, gestureState: any) => {
            if (state.refItem.handled) return;

            const _closeThreshold = closeThreshold();
            state.refItem.handled = true;
            currentValue.x = undefined;
            menuAnimation.currentValue.x = undefined;

            const diff = gestureState.dx - (state.refItem.startValue ?? 0);
            const i = state.index ?? 0;
            const speed = 200;

            if (Math.abs(diff) > _closeThreshold) {
                if (diff < 0) {
                    if (i + 1 < children.length) loadChildren(i + 1);
                    else tAnimate(i, speed);
                } else {
                    if (i - 1 >= 0) loadChildren(i - 1);
                    else tAnimate(i, speed);
                }
            } else {
                tAnimate(i, speed);
            }

            globalData.activePan = false;
        };

        const shouldCaptureHorizontal = (gestureState: any) => {
            if (props.disableSwipe || (props.onSwipe && props.onSwipe(state.index) == false)) {
                return false;
            }
            if (!globalData.panEnabled || visibleChildren.length <= 1) {
                return false;
            }
            const { dx, dy } = gestureState;
            const threshold = 12;
            return Math.abs(dx) > threshold && Math.abs(dx) > Math.abs(dy) * 1.5;
        };

        state.refItem.panResponse = PanResponder.create({
            onMoveShouldSetPanResponderCapture: (_, gestureState) => shouldCaptureHorizontal(gestureState),
            onMoveShouldSetPanResponder: (_, gestureState) => shouldCaptureHorizontal(gestureState),
            onPanResponderGrant: (_, gestureState) => {
                const currentIndex = state.index ?? 0;
                state.refItem.startValue = gestureState.dx;
                state.refItem.handled = false;
                globalData.activePan = true;

                animate.x.stopAnimation();
                menuAnimation.animate.x.stopAnimation();
                animate.x.setValue(currentIndex);
                menuAnimation.animate.x.setValue(currentIndex);
                return true;
            },
            onPanResponderTerminationRequest: () => false,
            onPanResponderTerminate: onRelease,
            onPanResponderMove: (_, gestureState) => {
                const width = state.containerWidth || 1;
                const currentIndex = state.index ?? 0;
                const dragDelta = gestureState.dx - (state.refItem.startValue ?? 0);
                const dragOffsetInTabs = -dragDelta / width;
                const nextValue = Math.max(
                    0,
                    Math.min(visibleChildren.length - 1, currentIndex + dragOffsetInTabs)
                );

                animate.x.setValue(nextValue);
                menuAnimation.animate.x.setValue(nextValue);
            },
            onPanResponderEnd: onRelease,
            onPanResponderRelease: onRelease,
        });
    }, tAnimate, visibleChildren.length, state.containerWidth);
    assign();

    const contextValue: ITabBarContext = {
        onChange: (index: number) => { },
        onMenuChange: (index?: number, menuItemWidth?: number) => {
            if (index != undefined) loadChildren(index);
            else if (menuItemWidth !== undefined) {
                state.refItem.menuItemWidth = menuItemWidth;
                menuAnimation.animateX(state.index);
            }
        },
        props: props,
        lazyLoading: props.lazyLoading ?? false,
        selectedIndex: state.index ?? 0,
        animated: menuAnimation.animate as any,
    };

    const transformMarginLeft = locMemo(() => {
        return pixelOffsets.length > 1 && state.containerWidth > 0
            ? {
                marginLeft: animate.x.interpolate({
                    inputRange: pixelOffsets.map((_, i) => i),
                    outputRange: pixelOffsets,
                    extrapolate: "clamp",
                }),
            }
            : undefined;
    }, ...pixelOffsets, state.containerWidth, animate.x);

    const tabMenu =
        visibleChildren.length > 1 ? (
            <TabBarContext.Provider value={contextValue}>
                <TabBarMenu children={children} />
            </TabBarContext.Provider>
        ) : null;

    return (
        <View
            style={locMem({ flex: 1, overflow: "hidden" })}
            onLayout={locMem(({ nativeEvent }) => {
                const w = nativeEvent.layout.width;
                if (w > 0 && w !== state.containerWidth) {
                    const currentIndex = state.index ?? 0;
                    const oldW = state.containerWidth;
                    // Scale index temporarily so interpolate(oldW) outputs -currentIndex * w immediately
                    const tempIndex = oldW > 0 ? (currentIndex * w) / oldW : currentIndex;

                    currentValue.x = undefined;
                    animate.x.stopAnimation();
                    animate.x.setValue(tempIndex);
                    currentValue.x = tempIndex;

                    resizeTimer(() => {
                        state.containerWidth = w;
                        // Once pixelOffsets updates to the new width w, restore the true index
                        animate.x.setValue(currentIndex);
                        currentValue.x = currentIndex;
                    });
                }
            })}>
            {position === "Top" ? tabMenu : null}
            <AnimatedView
                css={locMem(x => x.cls("_tabBar").joinRight(props.css), props.css)}
                style={locMemo(() => [
                    {
                        flex: 1,
                        flexDirection: "row",
                        width: `${visibleChildren.length * 100}%`,
                    },
                    transformMarginLeft,
                ], transformMarginLeft, visibleChildren.length)}
                {...state.refItem.panResponse.panHandlers}
            >
                {children.map((x, i) => (
                    <NativeView
                        style={locMemo(() => ([{
                            width: `${100 / visibleChildren.length}%`,
                            height: "100%",
                        }, props.contentStyle]), props.contentStyle, visibleChildren.length)}
                        key={i}>
                        {x.props.head}
                        {!props.disableScrolling && !x.props.disableScrolling ? (
                            <NativeAcrollView
                                nestedScrollEnabled={true}
                                style={locMem({
                                    flex: 1,
                                    width: "100%",
                                })}
                                contentContainerStyle={locMem({
                                    flexGrow: 1,
                                    width: "100%",
                                    maxWidth: "100%",
                                })}
                            >
                                {getView(i, x)}
                            </NativeAcrollView>
                        ) : (
                            getView(i, x)
                        )}
                    </NativeView>
                ))}
            </AnimatedView>
            {position !== "Top" ? tabMenu : null}
            {props.footer}
        </View>
    );
};

const ReAnimateTabBar = (props: TabBarProps) => {
    const {
        useSharedValue,
        useAnimatedStyle,
        withTiming,
        Easing: ReanimatedEasing,
        cancelAnimation,
        runOnJS,
    } = getReanimatedData();

    if (!ReAnimatedExists) {
        throw "ReAnimateTabBar uses react-native-reanimated. it need to be installed. or set useReanimated=false to use the standard version.";
    }

    const position = props.position ?? "Bottom";
    const { locMem, locMemo } = useLocalMemo();
    const children = locMemo(
        () => (Array.isArray(props.children) ? props.children : [props.children]).filter(x => x && x.props),
        props.children
    );
    const cLength = children.length;
    const visibleChildren = children.filter(
        x => x && ifSelector(x.props.ifTrue) !== false && (x.props.title || x.props.icon)
    );
    const count = Math.max(1, visibleChildren.length);

    const progress = useSharedValue(props.selectedTabIndex ?? 0);
    const menuAnimation = useAnimate({ easing: Easing.out(Easing.cubic) });

    const temp: Record<number, boolean> = {};
    temp[props.selectedTabIndex ?? 0] = true;

    const state = StateBuilder(() => ({
        index: props.selectedTabIndex ?? 0,
        refItem: {
            containerWidth: 0,
            menuItemWidth: 0,
            rItems: children.map(() => { }) as any as MenuChildren[],
            loadedViews: temp,
            startValue: undefined as number | undefined,
            handled: false,
            panResponse: undefined as any,
        },
    })).ignore("refItem").build();

    const closeThreshold = () => {
        let threshold = props.closeThreshold ?? "30%";
        if (typeof threshold == "string") {
            const percent = parseFloat(threshold.replace(/%/g, "").trim());
            return (state.refItem.containerWidth * percent) / 100;
        }
        return threshold;
    };

    const tAnimate = locMem(
        (index: number, speed: number = 250, fn?: () => void) => {
            menuAnimation.animateXAsync(index, undefined, menuAnimation.animating?.isAnimating ? 0 : speed);

            if (speed === 0) {
                progress.value = index;
                fn?.();
                return;
            }
            progress.value = withTiming(
                index,
                {
                    duration: speed,
                    easing: ReanimatedEasing.out(ReanimatedEasing.cubic),
                },
                (finished) => {
                    if (finished && fn) {
                        runOnJS(fn)();
                    }
                }
            );
        },
        progress,
        menuAnimation.animateXAsync
    );

    const animateLeft = locMem(
        async (index: number) => {
            tAnimate(index, 250, () => {
                state.index = index;
            });
        },
        tAnimate
    );

    const loadChildren = locMem(
        async (i: number, notAnimated?: boolean) => {
            if (i >= 0 && i < children.length && notAnimated !== true) {
                animateLeft(i);
            }
            if (!state.refItem.rItems[i] && children[i]) {
                state.refItem.loadedViews[i] = true;
                if (children[i].props.onLoad) children[i].props.onLoad();
            }
        },
        cLength,
        tAnimate
    );

    const getView = locMem(
        (index: number, view: any) => {
            if (props.lazyLoading && !state.refItem.loadedViews[index])
                return props.lazyLoadingEmptyView ?? <Loader loading={true} text={props.loadingText} />;
            return view;
        },
        props.lazyLoading,
        props.loadingText
    );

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
        const onRelease = (evt: any, gestureState: any) => {
            if (state.refItem.handled) return;

            const _closeThreshold = closeThreshold();
            state.refItem.handled = true;
            menuAnimation.currentValue.x = undefined;

            const diff = gestureState.dx - (state.refItem.startValue ?? 0);
            const i = state.index ?? 0;
            const speed = 200;

            if (Math.abs(diff) > _closeThreshold) {
                if (diff < 0) {
                    if (i + 1 < children.length) loadChildren(i + 1);
                    else tAnimate(i, speed);
                } else {
                    if (i - 1 >= 0) loadChildren(i - 1);
                    else tAnimate(i, speed);
                }
            } else {
                tAnimate(i, speed);
            }

            globalData.activePan = false;
        };

        const shouldCaptureHorizontal = (gestureState: any) => {
            if (props.disableSwipe || (props.onSwipe && props.onSwipe(state.index) == false)) {
                return false;
            }
            if (!globalData.panEnabled || visibleChildren.length <= 1) {
                return false;
            }
            const { dx, dy } = gestureState;
            const threshold = 12;
            return Math.abs(dx) > threshold && Math.abs(dx) > Math.abs(dy) * 1.5;
        };

        state.refItem.panResponse = PanResponder.create({
            onMoveShouldSetPanResponderCapture: (_, gestureState) => shouldCaptureHorizontal(gestureState),
            onMoveShouldSetPanResponder: (_, gestureState) => shouldCaptureHorizontal(gestureState),
            onPanResponderGrant: (_, gestureState) => {
                const currentIndex = state.index ?? 0;
                state.refItem.startValue = gestureState.dx;
                state.refItem.handled = false;
                globalData.activePan = true;

                cancelAnimation(progress);
                menuAnimation.animate.x.stopAnimation();
                progress.value = currentIndex;
                menuAnimation.animate.x.setValue(currentIndex);
                return true;
            },
            onPanResponderTerminationRequest: () => false,
            onPanResponderTerminate: onRelease,
            onPanResponderMove: (_, gestureState) => {
                const width = state.refItem.containerWidth || 1;
                const currentIndex = state.index ?? 0;
                const dragDelta = gestureState.dx - (state.refItem.startValue ?? 0);
                const dragOffsetInTabs = -dragDelta / width;
                const nextValue = Math.max(
                    0,
                    Math.min(visibleChildren.length - 1, currentIndex + dragOffsetInTabs)
                );

                progress.value = nextValue;
                menuAnimation.animate.x.setValue(nextValue);
            },
            onPanResponderEnd: onRelease,
            onPanResponderRelease: onRelease,
        });
    }, tAnimate, visibleChildren.length, menuAnimation.animateXAsync);
    assign();

    const contextValue: ITabBarContext = {
        onChange: (index: number) => { },
        onMenuChange: (index?: number, menuItemWidth?: number) => {
            if (index != undefined) loadChildren(index);
            else if (menuItemWidth !== undefined) {
                state.refItem.menuItemWidth = menuItemWidth;
                menuAnimation.animateX(state.index);
            }
        },
        props: props,
        lazyLoading: props.lazyLoading ?? false,
        selectedIndex: state.index ?? 0,
        animated: menuAnimation.animate as any,
    };

    const animatedContainerStyle = useAnimatedStyle(() => {
        if (count <= 1) return { transform: [{ translateX: "0%" }] };
        const percentOffset = -(progress.value * 100) / count;
        return {
            transform: [{ translateX: `${percentOffset}%` }],
        };
    }, Platform.OS == "web" ? [count] : undefined);

    const tabMenu =
        visibleChildren.length > 1 ? (
            <TabBarContext.Provider value={contextValue}>
                <TabBarMenu children={children} />
            </TabBarContext.Provider>
        ) : null;

    return (
        <View
            style={locMem({ flex: 1, overflow: "hidden" })}
            onLayout={locMem(({ nativeEvent }) => {
                const w = nativeEvent.layout.width;
                if (w > 0 && w !== state.refItem.containerWidth) {
                    state.refItem.containerWidth = w;
                }
            })}
        >
            {position === "Top" ? tabMenu : null}
            <ReAnimatedView
                css={locMem(x => x.cls("_tabBar").joinRight(props.css), props.css)}
                style={[
                    {
                        flex: 1,
                        flexDirection: "row",
                        width: `${count * 100}%`,
                    },
                    animatedContainerStyle,
                ]}
                {...state.refItem.panResponse.panHandlers}
            >
                {children.map((x, i) => (
                    <NativeView
                        style={locMemo(
                            () => [
                                {
                                    width: `${100 / count}%`,
                                    height: "100%",
                                },
                                props.contentStyle,
                            ],
                            props.contentStyle,
                            count
                        )}
                        key={i}
                    >
                        {x.props.head}
                        {!props.disableScrolling && !x.props.disableScrolling ? (
                            <NativeAcrollView
                                nestedScrollEnabled={true}
                                style={locMem({
                                    flex: 1,
                                    width: "100%",
                                })}
                                contentContainerStyle={locMem({
                                    flexGrow: 1,
                                    width: "100%",
                                    maxWidth: "100%",
                                })}
                            >
                                {getView(i, x)}
                            </NativeAcrollView>
                        ) : (
                            getView(i, x)
                        )}
                    </NativeView>
                ))}
            </ReAnimatedView>
            {position !== "Top" ? tabMenu : null}
            {props.footer}
        </View>
    );
};

export const TabBar = (props: TabBarProps & { useReanimated?: boolean }) => {
    return props.useReanimated ? <ReAnimateTabBar {...props} /> : <StandardTabBar {...props} />;
};
