import * as React from "react";
import { AnimatedView, TouchableOpacity, View, Text, ScrollView, TextInput } from "./ReactNativeComponents";
import { globalData, InternalThemeContext } from "../theme/ThemeContext";
import { useAnimate, useLocalMemo } from "../hooks";
import StateBuilder from "../States";
import { setRef } from "../config";
import { CollabseProps, DropdownRefItem } from "../Typse";
import { Icon, LibIcon } from "./Icon";
import { ArrowDown } from "lucide-react-native"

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

    return (
        <View ifTrue={props.ifTrue} style={props.style} css={locMem(x => x.joinRight(`bor:5 wi:100% mih:30 bow:.5 boc:#CCC _overflow pa:5`).joinRight(props.css), props.css)}>
            <TouchableOpacity onPress={locMem(() => {
                props.onActiveStateChange?.(!state.visible);
                state.visible = !state.visible;
            }, props.onActiveStateChange)} css={locMem(x => x.joinLeft("wi:100% he:30 ali:center fld:row").joinRight(props.headerStyle), props.headerStyle)}>
                {props.icon}
                <Text css="fos-lg fow:bold">{props.text}</Text>
                <AnimatedView
                    css="_abc ri-2 wi-20 he-20 ali-center juc-center bac-transparent"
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
                    {props.animationIcon ?? <LibIcon size={20} name={ArrowDown} />}
                </AnimatedView>
            </TouchableOpacity>
            <AnimatedView css="wi:100% bac-transparent" style={{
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
                    backgroundColor: "transparent",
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