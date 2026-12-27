
import { View, AnimatedView } from "./ReactNativeComponents";
import * as React from "react";
import {
    useAnimate,
} from "../hooks/useAnimate";
import {
    useLocalMemo
} from "../hooks/useLocalMemo";
import { proc } from "../config";
import { ProgressBarProps, Size } from "../Typse";
import { Blur } from "./Blur";
import { PrimitiveObject } from "react-smart-state";


export const ProgressBar = ({
    value,
    color,
    speed,
    css,
    style,
    children
}: ProgressBarProps) => {
    const width = PrimitiveObject(0);
    const { animate, animateXAsync, animating } = useAnimate({
        speed: speed ?? 50
    });
    const { locMem, locMemo } = useLocalMemo();
    const applyProc = locMem(() => {
        animateXAsync(
            Math.round(
                proc(
                    Math.round(value * 100),
                    width.value
                )
            ), undefined, animating.isAnimating ? 0 : undefined
        );
    }, value)
    React.useEffect(() => {
        applyProc();
    }, [value, width.value]);

    let bound: number[] = locMemo(() => {
        const data: number[] = [];
        for (let i = 0; i <= 100; i++) {
            data.push(
                Math.round(
                    proc(i, width.value ?? 100)
                )
            );
        }

        return data;
    }, width.value);

    return (
        <View
            inspectDisplayName="ProgressBar"
            onLayout={locMem(e => {
                width.value = e.nativeEvent.layout.width;
            })}
            style={style}
            css={locMem(x => x.cls("_progressBar", "ProgressBar").joinRight(css), css)}>
            <Blur css="zi-1" />
            <View css="zi-3 bac:transparent wi-100% juc-center ali-center fld-row">
                {children}
            </View>
            <AnimatedView
                css="_progressBarAnimatedView"
                style={locMem({
                    backgroundColor: color ?? "green",
                    transform: [
                        {
                            translateX: animate.x.interpolate({
                                inputRange: bound,
                                outputRange: bound,
                                extrapolate: "clamp"
                            })
                        }
                    ]
                }, value, animate.x, bound)}
            />
        </View>
    );
};
