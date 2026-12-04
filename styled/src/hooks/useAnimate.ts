import * as React from "react";

import {
    Animated,
    Platform,
    Easing,
} from "react-native";
import { useLocalMemo } from "./useLocalMemo";
import { newId } from "react-smart-state";

export const useAnimate = ({
    y,
    x,
    speed,
    easing,
    delay,
    useNativeDriver = Platform.OS != "web"
}: any = {}) => {
    const currentValue = React.useRef({
        x: undefined,
        y: undefined
    }).current;
    const { mem } = useLocalMemo();
    const animate = React.useRef(
        new Animated.ValueXY({
            y: y ?? 0,
            x: x ?? 0
        })
    ).current;

    const animating = React.useRef({
        x: undefined,
        y: undefined,
        isAnimating: false,
        token: {}
    }).current;
    const animateY = mem((
        value: any,
        onFinished?: Function,
        sp?: any
    ) => {


        run(
            value,
            animate.y,
            "y",
            () => {
                animate.y.setValue(value);
                animate.y.flattenOffset();
                onFinished?.();
            },
            sp == 0 || value == currentValue.y ? 0 : sp,
        );
        currentValue.y = value;
    })

    const animateX = mem((
        value: any,
        onFinished?: Function,
        sp?: number
    ) => {
        run(
            value,
            animate.x,
            "x",
            () => {
                animate.x.setValue(value);
                animate.x.flattenOffset();
                onFinished?.();
            },
            sp == 0 || value == currentValue.x ? 0 : sp,
        );
        currentValue.x = value;
    })

    const run = mem((
        value: number,
        animObject: Animated.Value,
        key: "x" | "y",
        onFinished?: Function,
        sp?: number,
    ) => {
        try {
            animating.token = animating.token ?? {};
            const currentToken = animating.token[key] = newId();
            animating[key]?.stop?.();
            animating[key] = undefined;

            // If speed is 0, set value immediately
            if (sp === 0) {
                animObject.setValue(value);
                animating.isAnimating = Boolean(animating.x || animating.y);
                onFinished?.();
                return;
            }

            animating.isAnimating = true;

            animating[key] = Animated.timing(animObject, {
                toValue: value,
                duration: sp ?? speed ?? 300,
                easing: easing ?? Easing.linear,
                delay,
                useNativeDriver: useNativeDriver
            });

            animating[key].start(() => {
                if (currentToken === animating.token[key]) {
                    animating[key] = undefined;
                    animating.isAnimating = Boolean(animating.x || animating.y);
                    onFinished?.();
                }
            });
        } catch (e) {
            animating.isAnimating = false;
            console.error("animObject", e);
        }
    });


    const animateYAsync = mem(async (value: any, onFinished?: Function, sp?: any) => {
        animateY(value, onFinished, sp);
    });

    const animateXAsync = mem(async (value: any, onFinished?: Function, sp?: any) => {
        animateX(value, onFinished, sp);
    });

    return {
        animateY,
        animateX,
        animateYAsync,
        animateXAsync,
        run,
        animate,
        currentValue,
        animating
    };
};