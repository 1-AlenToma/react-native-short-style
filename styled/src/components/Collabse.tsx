import * as React from "react";
import { AnimatedView, TouchableOpacity, View, Text, ScrollView, TextInput } from "./ReactNativeComponents";
import { globalData, InternalThemeContext } from "../theme/ThemeContext";
import { useAnimate, useLocalMemo } from "../hooks";
import StateBuilder from "../States";
import { ifSelector, setRef } from "../config";
import { CollabseProps, DropdownRefItem } from "../Typse";
import { Icon } from "./Icon";
import * as ReactNtive from "react-native";

export const Collabse = React.forwardRef<DropdownRefItem, CollabseProps>((props, ref) => {

    const state = StateBuilder({
        visible: props.defaultActive ?? false
    }).build();
    const { locMem, locMemo } = useLocalMemo();

    const { animate, animateYAsync, animateXAsync } = useAnimate({ speed: 300, useNativeDriver: false });
    const show = locMem(() => {
        animateXAsync(state.visible ? 1 : 0,
            () => { }, 1000)

        animateYAsync(state.visible ? 1 : 0, () => props.onAnimationEnd?.(state.visible));
    })

    setRef(ref, {
        open: () => state.visible = true,
        close: () => state.visible = false,
        selectedValue: state.visible
    });

    React.useEffect(() => {
        show();
    }, [])

    state.useEffect(() => show(), "visible")
    if (ifSelector(props.ifTrue) == false)
        return null;

    return (
        <View style={props.style} css={locMemo(() => x => x.joinRight(`bor:5 wi:100% mih:30 bow:.5 boc:#CCC _overflow pa:5`).joinRight(props.css), props.css)}>
            <TouchableOpacity onPress={locMem(() => {
                props.onActiveStateChange?.(!state.visible);
                state.visible = !state.visible;
            }, props.onActiveStateChange)} css={locMemo(() => x => x.joinLeft("wi:100% he:30 ali:center fld:row").joinRight(props.headerStyle), props.headerStyle)}>
                {props.icon}
                <Text css="fos-lg fow:bold">{props.text}</Text>
                <AnimatedView
                    css="_abc ri-2 wi-20 he-20 ali-center jus-center"
                    style={{
                        transform: [
                            {
                                rotate: animate.y.interpolate({
                                    inputRange: [0, 1],
                                    outputRange: ["0deg", "180deg"],
                                }),
                            },
                        ],
                    }}>
                    {props.animationIcon ?? <Icon type="AntDesign" size={20} name="down" />}
                </AnimatedView>
            </TouchableOpacity>
            <AnimatedView css="wi:100%" style={{
                overflow: "hidden",
                maxHeight: animate.y.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0, globalData.window.height],
                    extrapolate: "clamp"
                })
            }}>
                <AnimatedView style={{
                    flex: 0,
                    flexGrow: 1,
                    opacity: animate.x.interpolate({
                        inputRange: [0, 1],
                        outputRange: [0, 1],
                        extrapolate: "clamp"
                    })

                }}>
                    {
                        state.visible || !props.lazyLoading ? props.children : null
                    }
                </AnimatedView>
            </AnimatedView>
        </View>
    )

})