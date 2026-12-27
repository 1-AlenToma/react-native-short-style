import { View, AnimatedView, Text, TouchableOpacity, ScrollView } from "./ReactNativeComponents";
import { InternalThemeContext, globalData } from "../theme/ThemeContext";
import { useAnimate, useLocalMemo, useTimer } from "../hooks";
import StateBuilder from "../States";
import { Easing, Platform } from "react-native";
import { newId, proc } from "../config";
import * as React from "react";
import {
    Animated,
    PanResponder
} from "react-native";
import { ActionSheetProps, Size } from "../Typse";
import { Blur } from "./Blur";
import { Portal } from "./Portal";
export const ActionSheet = (props: ActionSheetProps) => {
    globalData.useHook("containerSize")
    let position = props.position ?? "Bottom";
    const isVertical = ["Top", "Bottom"].includes(position);
    const dragHandler = props.dragHandler ?? "Header";
    const state = StateBuilder(() => ({
        id: newId(),
        size: undefined as Size | undefined,
        isVisible: false,
        show: false,
        refItem: {
            startValue: 0,
            isTouched: false,
            loaded: false
        }
    })).ignore("refItem", "size").build();
    const contendChangeTimer = useTimer(10);
    const loadedtimer = useTimer(20)

    const { locMem, locMemo } = useLocalMemo();

    let sheetSize = locMem(() => {
        let h: any = props.size ?? "50%";
        if (props.size == "content") {
            h = (isVertical ? state.size?.height : state.size?.width) ?? "5%";
        }

        if ((typeof h === "string")) {
            h = proc(parseFloat((h?.toString() ?? "0").replace(/%/g, "").trim()), (isVertical ? globalData.containerSize.height : globalData.containerSize.width));
        }
        let value = Math.min(h, proc(isVertical ? globalData.containerSize.height : globalData.containerSize.width, 90));
        return value;
    }, props.size, position)

    const closeThreshold = () => {
        let threshold = props.closeThreshold ?? "40%";
        if (typeof threshold == "string") {
            const percent = parseFloat(threshold.replace(/%/g, "").trim());
            threshold = (sheetSize() * percent) / 100;
        }

        return threshold;
    }

    const timer = useTimer(100);
    const { animateYAsync, animateXAsync, animate, animating } = useAnimate({
        y: 0,
        x: 0,
        speed: props.speed,
        easing: props.easing ?? Easing.bounce
    });

    const blurAnimation = useAnimate({
        speed: 20,
    });
    let interpolate = () => {
        const aSize = sheetSize();
        let size = globalData.containerSize;
        return [0, aSize, isVertical ? size.height : size.width]
    }

    const firstValue = (show?: boolean) => {
        let inter = interpolate();
        show = show == undefined ? state.isVisible : show;
        switch (position) {
            case "Bottom":
            case "Right":
                return show ? inter[0] : inter[1];
            case "Top":
            case "Left":
                return show ? inter[0] : -inter[1];
        }
    }

    let toggle = async (show: boolean) => {
        if (show && !state.isVisible) {
            state.isVisible = show;
            if (!state.refItem.loaded)
                return;
        }

        if (props.lazyLoading && !show && state.show) {
            state.show = show;
        }

        const fn = !isVertical ? animateXAsync : animateYAsync;
        blurAnimation.animateXAsync(show ? 1 : 0, undefined, 20)
        await fn(firstValue(show && state.refItem.loaded),
            () => {
                state.batch(() => {
                    if (!show && props.isVisible) {
                        state.refItem.loaded = false;
                        props.onHide();
                    }
                    if (show != state.isVisible) {
                        state.isVisible = show;
                    }

                    if (props.lazyLoading)
                        state.show = show;
                });
            }
            , animating.isAnimating || !state.refItem.loaded ? 0 : undefined);
    }

    const screenSizeUpdated = () => {
        timer(() => {
            if (state.isVisible || props.isVisible) {
                //animate.flattenOffset();
                toggle(props.isVisible)
            }
        })
    }

    React.useEffect(() => {
        animate.flattenOffset();
        screenSizeUpdated();
    }, [position]);

    React.useEffect(() => {
        if (props.size === "content")
            screenSizeUpdated();
    }, [state.size])

    // Run the animation whenever the internal visibility actually shifts
    React.useEffect(() => {
        toggle(props.isVisible);
    }, [props.isVisible]);

    React.useEffect(() => {
        if (!state.refItem.loaded && state.isVisible) {
            toggle(true);
        }
        loadedtimer(() => {
            if (state.isVisible) {
                state.refItem.loaded = true;
                toggle(true);
            }
        }, 50);
    }, [state.isVisible, position, state.size])


    const _css: any = locMemo(() => {
        return x => x.joinLeft("zi-5 maw-99% ._overflow mat-5 bac-transparent").joinRight(props.css).zI(5).importantValue();
    }, props.css);

    const handle = state.isVisible && locMemo(() => {
        const handleStyle: any = {};
        if (!isVertical && position == "Left")
            handleStyle.right = 8;
        if (!isVertical && position == "Right")
            handleStyle.left = 8;
        if (isVertical && position == "Top")
            handleStyle.bottom = 8;
        if (isVertical && position == "Bottom")
            handleStyle.top = 8;
        let Handle = Platform.OS == "web" ? TouchableOpacity : View;
        return (<Handle
            activeOpacity={1}
            onPressIn={locMem(() => state.refItem.isTouched = true)}
            onPressOut={locMem(() => state.refItem.isTouched = false)}
            style={locMem({
                backgroundColor: "transparent",
                ...handleStyle
            }, position, isVertical)}
            css={locMem(x => x.join(!isVertical ? "_actionSheet_horizontal_handle" : "_actionSheet_vertical_handle").joinRight(props.handleStyle), props.handleStyle, isVertical)}
            onTouchStart={locMem((e) => {
                state.refItem.isTouched = true;
            })}>
            <TouchableOpacity
                onPress={locMem(() => {
                    toggle(false);
                    // state.isVisible = false;
                }, toggle)}
                css={locMem(x => x.join(!isVertical ? "_actionSheet_horizontal_handle_Button" : "_actionSheet_vertical_handle_Button").joinRight(props.handleButtonStyle), props.handleButtonStyle, isVertical)}>
            </TouchableOpacity>
        </Handle>)
    }, toggle, isVertical, position, props.handleStyle, props.handleButtonStyle)
    const panShouldClose = (gestureState: any) => {

        let newValue = !isVertical ? gestureState.dx : gestureState.dy;
        let diff = newValue - state.refItem.startValue;
        const _closeThreshold = closeThreshold();
        const shouldClose = isVertical
            ? (position === "Top" ? diff < -_closeThreshold : diff > _closeThreshold)
            : (position === "Left" ? diff < -_closeThreshold : diff > _closeThreshold);

        return shouldClose;
    }
    const panResponse = !state.isVisible ? { panHandlers: {} } : PanResponder.create({
        onMoveShouldSetPanResponder: (
            evt,
            gestureState
        ) => {
            const { dx, dy } = gestureState;
            return (
                (state.refItem.isTouched || dragHandler === "All") &&
                (dx > 2 ||
                    dx < -2 ||
                    dy > 2 ||
                    dy < -2)
            );
        },
        onPanResponderGrant: (
            e,
            gestureState
        ) => {
            if (!isVertical)
                state.refItem.startValue = gestureState.dx;
            else
                state.refItem.startValue = gestureState.dy;
            animate.setValue({
                x: isVertical ? 0 : firstValue(),
                y: isVertical ? firstValue() : 0
            });
            animate.extractOffset();

            return true;
        },
        onPanResponderMove: (e, gestureState) => {
            if (!isVertical) {
                animate.x.setValue(gestureState.dx);
            } else {
                animate.y.setValue(gestureState.dy);
            }

            if (panShouldClose(gestureState))
                blurAnimation.currentValue.x !== 0 && blurAnimation.animateX(0)
            else blurAnimation.currentValue.x !== 1 && blurAnimation.animateX(1)
        },
        onPanResponderRelease: (
            evt,
            gestureState
        ) => {

            let old = firstValue();


            animate.flattenOffset();

            if (panShouldClose(gestureState)) {
                toggle(false);
            } else {
                // Use animateXAsync for horizontal sheets, animateYAsync for vertical
                (!isVertical ? animateXAsync : animateYAsync)(old);
            }
            return false;

        }
    })

    const inter = interpolate();
    const range = (position === "Top" || position === "Left")
        ? [-inter[2], -inter[1], 0]
        : inter;

    let transform: any;
    if (isVertical) {
        transform = {
            translateY: animate.y.interpolate({
                inputRange: range,
                outputRange: range,
                extrapolate: "clamp"
            })
        }
    } else {
        transform = {
            translateX: animate.x.interpolate({
                inputRange: range,
                outputRange: range,
                extrapolate: "clamp"
            })
        }
    }

    const aSheetSize = sheetSize();
    let zIndex = globalData.portals.elems.has(state.id) ? globalData.portals.keys.indexOf(state.id) : globalData.portals.totalItems;
    return (
        <Portal id={state.id} visible={state.isVisible}>
            <View inspectDisplayName="ActionSheetContainer" css={`co-transparent _topPostion ActionSheetContainer zi-${zIndex + 300}`}>
                <Blur style={locMemo(() => ({
                    opacity: blurAnimation.animate.x.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0, .5]
                    })
                }), blurAnimation.animate.x)} onPress={() => {
                    if (!props.disableBlurClick)
                        toggle(false);
                    // state.isVisible= false;
                }} css="zi:1" />
                <AnimatedView
                    inspectDisplayName="ActionSheet"
                    onTouchEnd={locMem((event) => {
                        state.refItem.isTouched = false;
                    })}
                    css={`_actionSheet _actionSheet_${position} zi-2 ActionSheet`}
                    style={{
                        width: !isVertical ? (props.size == "content" ? aSheetSize : (props.size ?? "50%")) : "99%",
                        height: isVertical ? (props.size == "content" ? aSheetSize : (props.size ?? "50%")) : "100%",
                        transform: [transform]
                    }}  {...panResponse.panHandlers}>
                    <View
                        inspectDisplayName="ActionSheetContent"
                        style={locMem({
                            flexDirection: !isVertical ? "row" : undefined
                        }, isVertical)}
                        css="wi:100% he:100% pa:10 flex:1 ActionSheetContent">
                        {position == "Bottom" || position == "Right" ? handle : null}
                        <View ifTrue={state.show || !props.lazyLoading}
                            css={_css}
                            style={locMemo(() =>
                                [(props.size != "content" ? {
                                    flex: 1,
                                    flexGrow: 1,

                                } : undefined), ...(Array.isArray(props.style) && props.style ? props.style : [props.style])], props.size, props.style)}
                            onLayout={props.size == "content" ? locMem(({ nativeEvent }) => {
                                if (props.size == "content") {
                                    contendChangeTimer(() => {
                                        state.size = {
                                            height: nativeEvent.layout.height + 50,
                                            width: nativeEvent.layout.width + 50
                                        }
                                    });
                                }
                            }, props.size) : undefined}>
                            {props.children}
                        </View>
                        {position == "Top" || position == "Left" ? handle : null}
                    </View>
                </AnimatedView >
            </View >
        </Portal >
    );
}