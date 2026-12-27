import { useRef, useEffect } from "react";
import { ActivityIndicator, ActivityIndicatorProps } from "react-native";
import { View, Text, TouchableOpacity } from "../components/ReactNativeComponents";
import { ProgressBar } from "../components/ProgressBar";
import buildState from "react-smart-state";
import { useLocalMemo } from "./useLocalMemo";
import { readAble } from "../config/Methods";
import { ProgressBarProps, CSS_String } from "../Typse";

export const useLoader = (
    {
        initValue,
        text,
        size,
        onPress,
        progressBarProps,
        textCss,
        activityIndicatorProps,
        progressText,
    }: {
        initValue?: boolean;
        text?: string | ((progress: number) => string),
        size?: number | "small" | "large",
        onPress?: () => void,
        progressBarProps?: ProgressBarProps,
        textCss?: CSS_String,
        activityIndicatorProps?: ActivityIndicatorProps,
        progressText?: (progress: number) => string
    }) => {
    const Container = onPress ? TouchableOpacity : View;
    const extraData = useRef(undefined);
    const { locMem, locMemo } = useLocalMemo();
    const state = buildState(() => ({
        loading: initValue ?? false,
        progressValue: undefined as number | undefined,
        hide: () => {
            extraData.current = undefined;
            state.batch(() => {
                state.progressValue = undefined;
                state.loading = false;
            })
        },
        show: (progress?: 0 | 0.1 | 0.2 | 0.3 | 0.4 | 0.5 | 0.6 | 0.7 | 0.8 | 0.9 | 1 | (number & {})) => {
            state.batch(() => {
                state.progressValue = progress;
                state.loading = true;
            })
        },
        get: () => {
            return extraData.current;
        },
        set: (value: any) => {
            extraData.current = value;
            return state;
        },
        elem: null as any
    })).ignore("elem").build();

    const elem = locMemo(() => !state.loading ? null : (
        <Container activeOpacity={1} onPress={onPress} css="_abc fl-1 to-0 le-0 wi-100% he-100% zi-9999 juc-center ali-center bac-transparent">
            <View css="wi-100% he-100% _blur zi-1" />
            <ActivityIndicator
                {...activityIndicatorProps ?? {}}
                size={size ?? "large"}
                style={locMem({
                    zIndex: 2
                })}
            />
            <ProgressBar
                {...(progressBarProps ?? {})}
                ifTrue={(state.progressValue ?? 0) > 0}
                value={state.progressValue}>
                <Text css={locMem(x => x.joinLeft("fos-12 bold co-#FFFFFF").joinRight(textCss), textCss)}>{progressText?.((state.progressValue ?? 0) * 100) ?? readAble((state.progressValue ?? 0) * 100)}%</Text>
            </ProgressBar>
            <Text
                ifTrue={text != undefined}
                css={locMem(x => x.joinLeft("bold co:#ffffff fos:18 zi:3").joinRight(textCss), textCss)}>
                {typeof text === "string" ? text : text?.(state.progressValue)}
            </Text>
        </Container>
    ), state.loading, state.progressValue, text, size, textCss, progressText, progressBarProps, activityIndicatorProps);

    locMemo(() => {
        delete state.elem;
        Object.defineProperty(state, "elem",
            {
                get: () => elem,
                configurable: true
            });
    }, elem)


    useEffect(() => {
        state.loading = initValue ?? false;
    }, [initValue]);

    return state
};