import { AnimatedStyledProps } from "../Typse";
import { AnimatedView } from "./ReactNativeComponents";
import { CreateView } from "./helper";
export let ReAnimatedExists = false;
var OAnimatedView: any = AnimatedView;
export var ReanimatedData: any = {};


export const getReanimatedData = () => {
    try {
        if (ReAnimatedExists)
            return ReanimatedData;
        ReanimatedData = require("react-native-reanimated");
        const { View } = ReanimatedData?.default;
        if (View) {
            ReAnimatedExists = true;
            OAnimatedView = View;
        }
    } catch {
        ReAnimatedExists = false;
    }

    return ReanimatedData;
}
getReanimatedData();

export const ReAnimatedView = (props: AnimatedStyledProps) => {
    return <OAnimatedView {...props} />
}