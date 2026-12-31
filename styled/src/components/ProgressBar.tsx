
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
import { useTimer } from "../hooks";


export const ProgressBar = ({
    value,
    color,
    speed,
    css,
    style,
    children
}: ProgressBarProps) => {
    const [width, setWidth] = React.useState(0)
    const { animate, animateXAsync, animating } = useAnimate({
        speed: speed ?? 50,
    });
    const { locMem, locMemo } = useLocalMemo();

    const applyProc = locMem(() => {
        if (width <= 0) return;
        // Animate normalized progress (e.g., 0 to 100) instead of raw pixels
        const targetPercent = Math.round(value * 100);
        animateXAsync(targetPercent, undefined, animating.isAnimating ? 0 : undefined);
    }, value, width, animateXAsync);

    React.useEffect(() => {
        applyProc();
    }, [applyProc]);

    const animatedStyle = locMemo(() => {
        const hasMeasured = width > 0;
        return {
            backgroundColor: color ?? "rgb(58 117 253)",
            // Hide until onLayout measures width so it never flashes at 100%
            opacity: hasMeasured ? 1 : 0,
            transform: [
                {
                    translateX: animate.x.interpolate({
                        inputRange:[0, 100],
                        // 0% -> shifted completely left (-width)
                        // 100% -> flush at 0
                        outputRange: [hasMeasured ? -width : -9999, 0],
                        extrapolate: "clamp",
                    }),
                },
            ],
        };
    }, animate.x, color, width);

    return (
        <View
            inspectDisplayName="ProgressBar"
            onLayout={locMem((e) => {
                setWidth(()=> e.nativeEvent.layout.width);
            })}
            style={style}
            css={locMem((x) => x.cls("_progressBar", "ProgressBar").joinRight(css), css)}>
            <Blur css="zi-1" />
            <View css="zi-3 bac:transparent wi-100% juc-center ali-center fld-row">
                {children}
            </View>
            <AnimatedView
                css="_progressBarAnimatedView"
                style={animatedStyle}
            />
        </View>
    );
};
