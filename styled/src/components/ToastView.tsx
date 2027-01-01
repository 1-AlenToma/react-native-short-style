import * as React from "react";
import { View, Text, AnimatedView, TouchableOpacity } from "./ReactNativeComponents";
import { CSS_String, Size, ToastProps } from "../Typse";
import { globalData, InternalThemeContext } from "../theme/ThemeContext";
import StateBuilder from "../States";
import { newId } from "../config";
import { useAnimate, useLocalMemo, useTimer } from "../hooks";
import { ProgressBar } from "./ProgressBar";
import { Icon, LibIcon } from "./Icon";
import { Platform, StatusBar } from 'react-native';
import { Portal } from "./Portal";
import { TriangleExclamationPoint, Check, Info, X } from "lucide-react-native"

export const ToastView = () => {
    globalData.useHook("screen", "alertViewData.toastData");
    const { animate, animateY, currentValue } = useAnimate();
    const data = globalData.alertViewData.toastData ?? {} as ToastProps;
    data.position = data.position ?? "Top";
    const timer = useTimer(100);
    const state = StateBuilder(() => ({
        size: undefined as Size,
        id: newId(),
        counter: 0,
        visible: false
    })).ignore("id").build();
    const { locMem } = useLocalMemo();

    let interpolate = [0, 1];

    const startCounter = locMem(() => {
        if (data.loader == false)
            return;
        state.counter += data.loaderCounter ?? .01;
        if (state.counter < 1)
            timer(() => startCounter());
        else state.visible = false;
    }, data.loader, data)


    if (state.size) {
        if (data.position == "Top") {
            interpolate = [-state.size.height, Platform.OS == "web" ? 5 : StatusBar.currentHeight];
        } else {
            interpolate = [globalData.window.height + state.size.height, (globalData.window.height - state.size.height) - 30];
        }
    }

    const animateTop = locMem(() => {
        const v = state.visible ? 1 : 0;
        if (currentValue.y == v || !state.size)
            return;

        timer.clear();
        animateY(v, () => {
            if (state.visible) {
                state.counter = 0;
                startCounter();
            }


            if (!state.visible) {
                state.counter = 0;
                state.size = undefined;
                globalData.alertViewData.toastData = undefined;
                timer.clear();
            }
        });
    }, globalData.alertViewData.toastData)

    globalData.useEffect(() => {
        state.counter = 0;
        state.visible = globalData.alertViewData.toastData != undefined;
    }, "alertViewData.toastData")

    state.useEffect(() => {
        if (state.size)
            animateTop();
    }, "visible", "size")

    let typeInfo = {
        css: undefined as CSS_String | undefined,
        icon: undefined
    }
    let closeIconColor = "co-red";
    switch (data.type) {
        case "Error":
            closeIconColor = "co-white";
            typeInfo = {
                css: `_${data.type.toLowerCase()}`,
                icon: (<LibIcon name={TriangleExclamationPoint} size={30} css="co:white" />)
            }
            break;
        case "Info":
            typeInfo = {
                css: `_${data.type.toLowerCase()}`,
                icon: (<LibIcon name={Info} size={30} css="co:white" />)
            }
            break;
        case "Warning":
            typeInfo = {
                css: `_${data.type.toLowerCase()}`,
                icon: (<LibIcon name={TriangleExclamationPoint} size={30} css="co:white" />)
            }
            break;
        case "Success":
            typeInfo = {
                css: `_${data.type.toLowerCase()}`,
                icon: (<LibIcon name={Check} size={30} css="co:white" />)
            }
            break;
    }


    return (<Portal id={state.id} visible={data.message != undefined}>
        <AnimatedView
            onLayout={locMem(({ nativeEvent }) => {
                if (!state.size)
                    state.size = nativeEvent.layout;
            })} style={locMem({
                left: state.size ? (globalData.window.width - state.size.width) / 2 : 0,
                top: !state.size ? (data.position == "Bottom" ? "100%" : "-100%") : 0,
                transform: [{
                    translateY: animate.y.interpolate({
                        inputRange: [0, 1],
                        outputRange: interpolate,
                        extrapolate: "clamp"
                    })
                }]
            }, state.size, animate.y, globalData.window.width, data.position)} css={locMem(x => x.cls("_toast").joinRight(typeInfo.css).zI(999).joinRight(data.css), data.css, typeInfo.css)}>
            <View>
                <View css={locMem(x => x.cls("_abc").fl(1).fillView().to(0).ri(5).zI(3).juC("flex-start").alI("flex-end").baC(".co-transparent"))}>
                    <TouchableOpacity onPress={locMem(() => state.visible = false)} css="wi-20 bac-transparent-!important">
                        {data.closeIcon ?? <LibIcon css={closeIconColor} name={X} size={20} />}
                    </TouchableOpacity>
                </View>
                <View ifTrue={data.icon != undefined || typeInfo.icon != undefined} css="fl:1 maw:40 zi:1 bac:transparent">
                    {data.icon ?? typeInfo.icon}
                </View>
                <View css="fl:1 zi:1 bac:transparent">
                    <Text ifTrue={data.title != undefined} css={locMem(x => x.joinLeft("fos-lg maw:90% fow:bold").joinRight(typeInfo.css), typeInfo.css)}>{data.title}</Text>
                    <Text css={locMem(x => x.joinLeft(`fos-md maw:90% pab:5`).joinRight(typeInfo.css), typeInfo.css)}>{data.message}</Text>
                </View>
            </View>
            <ProgressBar ifTrue={data.loader !== false} color={data.loaderBg} children={null} value={state.counter} css="_toastProgressView" />
        </AnimatedView>
    </Portal>);
}