import StateBuilder from "react-smart-state";
import { ProgressBar, SliderView } from "react-native-short-style"
import { Block } from "./Block";



export const ProgressView = () => {
    const state = StateBuilder({
        sliderValue: .5
    }).build();


    return (<Block title="ProgressBar">
        <ProgressBar value={state.sliderValue} />
        <SliderView
            css="mat:30"
            showValue={false}
            disableValuePreview={false}
            animationType="spring"
            minimumValue={0}
            value={state.sliderValue}
            onValueChange={(v) => state.sliderValue = v[0]}
            maximumValue={1}
            step={.1}
            enableButtons={true} />
    </Block>)
}