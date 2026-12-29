import * as React from "react";
import { AnimatedView, TouchableOpacity, View, Text } from "./ReactNativeComponents";
import { globalData, InternalThemeContext } from "../theme/ThemeContext";
import { useAnimate, useLocalMemo, useTimer } from "../hooks";
import StateBuilder from "../States";
import { Easing, Platform, ViewStyle } from "react-native";
import { newId, optionalStyle } from "../config";
import { ModalProps } from "../Typse";
import { Button } from "./Button";
import { Icon, LibIcon } from "./Icon";
import { Blur } from "./Blur";
import { Portal } from "./Portal";
import { X } from "lucide-react-native";


export const Modal = (props: ModalProps) => {
    const transform = React.useRef<any>({}).current;
   
    const { animate, animateXAsync, animateYAsync } = useAnimate({
        speed: props.speed ?? 200,
        easing: props.easing ?? Easing.bounce
    });

    const state = StateBuilder(() => ({
        isVisible: undefined,
        animateValue: undefined,
        id: newId()
    })).build();
   //  globalData.useHook("containerSize");
    const { locMem, locMemo } = useLocalMemo();
    let toggle = async (show: boolean) => {
        if (show && !state.isVisible) {
            state.isVisible = show;
        }
        await animateYAsync(!show ? 0 : .5);
        await animateXAsync(!show ? 0 : 1, () => {
            try {
                if (!show && props.isVisible)
                    props.onHide();
                if (show != state.isVisible) {
                    state.isVisible = show;
                }
            } catch (e) {
                console.error(e)
            }
        });
    }

    React.useEffect(() => {
        toggle(props.isVisible);
    }, [props.isVisible])


    if (!transform[props.animationStyle == "Opacity" ? "opacity" : "scale"])
        transform[props.animationStyle == "Opacity" ? "opacity" : "scale"] = animate.x.interpolate({
            inputRange: [0, 1],
            outputRange: [0, 1],
            extrapolate: "clamp"
        });
    let style = Array.isArray(props.style) ? props.style : [props.style];
    let zIndex = globalData.portals.elems.has(state.id) ? globalData.portals.keys.indexOf(state.id) : globalData.portals.totalItems;
    return (
        <Portal id={state.id} visible={state.isVisible}>
            <View inspectDisplayName="ModalContainer" css="_blur op:1 bac:transparent fl:1 ModalContainer" style={locMem({ zIndex: zIndex + 300 }, zIndex)}>
                <Blur style={locMem({
                    opacity: animate.y
                }, animate.y, transform.opacity, transform.scale)}
                    onPress={locMem(props.disableBlurClick ? undefined : () => {
                        toggle(false);
                    }, props.disableBlurClick, toggle)} css="_blur zi:1" />
                <AnimatedView inspectDisplayName="Modal" {...props}
                    css={locMem(x=> x.join("._modalDefaultStyle zi:2 ._modal .sh-sm ._overflow Modal").joinRight(props.css), props.css)}
                    style={locMem([...style,
                    {
                        transform: transform.scale ? [transform] : undefined,
                        opacity: transform.opacity ? transform.opacity : undefined
                    }
                    ], props.style, transform.opacity, transform.scale)}>
                    <View ifTrue={props.addCloser == true || props.header != undefined} css={locMem(x => x.joinLeft("mah-40 mih-20 wi-100% juc-center").baC(".co-transparent").joinRight(props.headerContainerStyle))}>
                        {props.header && (typeof props.header == "string" ? <Text css="fos-lg fow:bold">{props.header}</Text> : props.header)}
                        <View ifTrue={props.addCloser == true} css={locMem(x => x.cls("_modalClose").to(-2).baC(".co-transparent"))}>
                            <Button
                                ifTrue={props.addCloser == true}
                                onPress={locMem(() => toggle(false), toggle)}
                                css={locMem(x => x.cls("sh-none", "_center").size(25, 25).baC(".co-transparent").juC("flex-end").pa(0).paL(1).boW(0))} icon={locMemo(() => <LibIcon name={X} size={20} />)} />
                        </View>
                    </View>
                    <View inspectDisplayName="ModalContent" css={locMem(x => x.fillView().cls("ModalContent").zI(1).baC(".co-transparent").if(props.addCloser == true, x => x.maT(Platform.OS == "web" ? 5 : 10)), props.addCloser)}>
                        {props.children}
                    </View>
                </AnimatedView>
            </View>
        </Portal>);
}

