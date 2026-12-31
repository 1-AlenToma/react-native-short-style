import { View, Text, Slider } from "./ReactNativeComponents";
import * as React from "react";
import {
    useLocalMemo,
    useTimer
} from "../hooks";
import { readAble } from "../config";
import { CSS_String } from "../Typse";
import { Button } from "./Button";
import { Icon, LibIcon } from './Icon';
import StateBuilder from '../States';
import { Platform, ViewStyle } from 'react-native';
import * as NativeSlider from '@miblanchard/react-native-slider';
import { globalData } from "../theme/ThemeContext";
import { Minus, Plus } from "lucide-react-native";

export const SliderView = (props: NativeSlider.SliderProps & {
    enableButtons?: boolean,
    buttonCss?: CSS_String,
    buttonIconCss?: CSS_String,
    ifTrue?: () => boolean | boolean,
    style?: ViewStyle,
    css?: string;
    msTimeout?: number,
    disableValuePreview?: boolean;
    showValue?: boolean;
    showValueCss?: CSS_String;
}) => {

    const state = StateBuilder({
        value: props.value,
        sliding: false
    }).build();
    const timer = useTimer(props.msTimeout ?? 800);
    const { locMem } = useLocalMemo();

    let btnValue = typeof state.value == "number" ? state.value : ((state.value as []).length <= 1 ? state.value[0] : undefined);
    let step = props.step != undefined ? props.step : 1;

    const onChange = locMem((value: any, index?: number) => {
        state.value = btnValue = value;

        (props.onSlidingComplete || props.onValueChange)?.(typeof value == "number" ? [value] : value, index ?? 0)
    }, props.onSlidingComplete, props.onValueChange, state.value)

    React.useEffect(() => {
        if (props.value !== state.value)
            state.value = props.value;
        timer(() => {
            state.sliding = false;
        });
        state.sliding = true;
    }, [props.value])

    const minus = locMem(() => {
        if (btnValue - step >= props.minimumValue)
            onChange(btnValue - step)
        else if (btnValue > props.minimumValue)
            onChange(props.minimumValue)
    }, onChange, props.minimumValue, state.value);

    const plus = locMem(() => {
        if (btnValue + step <= props.maximumValue)
            onChange(btnValue + step)
        else if (btnValue < props.maximumValue)
            onChange(props.maximumValue);
    }, onChange, props.maximumValue, state.value)



    return (
        <View ifTrue={props.ifTrue} css={locMem(x => x.cls("_slider juc:space-between").joinRight(props.css), props.css)} style={props.style}>
            <Button css={locMem(x => x.cls("_sliderButton").joinRight(props.buttonCss), props.buttonCss)}
                icon={locMem(<LibIcon size={15} color="white" name={Minus} css={props.buttonIconCss} />, props.buttonIconCss)}
                ifTrue={props.enableButtons && btnValue != undefined}
                onPressIn={locMem(() => state.sliding = true)}
                disabled={btnValue != undefined && props.minimumValue >= btnValue}
                whilePressed={minus} onPress={minus}></Button>
            <Text ifTrue={props.showValue == true} css={locMem(x => x.joinLeft("_sliderThump di-flex mat-0-!important mal-5-!important mar-5-!important wi-20 he-24 bow-1 boc-gray").joinRight(props.showValueCss), props.showValueCss)}>
                {`${readAble(btnValue as number, 1)}/${props.maximumValue}`}
            </Text>
            <Slider
                onStartShouldSetResponder={locMem(event =>
                    false
                )}
                renderAboveThumbComponent={props.disableValuePreview ? undefined : locMem(() => <Text style={({ display: !state.sliding ? "none" : "flex" })} css="_sliderThump pointerEvents-none">{`${readAble(btnValue as number, 1)}/${props.maximumValue}`}</Text>, props.maximumValue, btnValue, state.sliding)}
                {...props}
                onSlidingStart={locMem((event, index: number) => {
                    props.onSlidingStart?.(event, index);
                    state.sliding = true;
                }, props.onSlidingStart)}
                onTouchStart={locMem((e => {
                    globalData.panEnabled = false;
                }) as any)}
                onTouchEnd={locMem(e => {
                    globalData.panEnabled = true;
                })}
                value={state.value}
                containerStyle={locMem({ ...props.containerStyle, flex: 1, width: "100%", overflow: props.enableButtons ? "hidden" : undefined, maxWidth: props.enableButtons ? (Platform.OS == "web" ? "50%" : "75%") : undefined }, props.containerStyle, props.enableButtons)}
                onSlidingComplete={onChange} />
            <Button css={locMem(x => x.cls("_sliderButton").joinRight(props.buttonCss), props.buttonCss)}
                icon={locMem(<LibIcon size={15} color="white" name={Plus} css={props.buttonIconCss} />, props.buttonIconCss)}
                ifTrue={props.enableButtons && btnValue != undefined}
                disabled={btnValue != undefined && props.maximumValue <= btnValue}
                onPressIn={locMem(() => state.sliding = true)}
                whilePressed={plus} onPress={plus}></Button>
        </View>)
}
