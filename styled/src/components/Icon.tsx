import * as React from "react";
import { IConProps } from "../Typse";
import { CreateView } from "./helper";
import { useLocalMemo, useTimer } from "../hooks";
import { flatStyle } from "../config";
import { globalData } from "../theme/ThemeContext";

let styledItems = {};
export const Icon = (props: IConProps) => {
    const [flash, setFlash] = React.useState<any>(undefined);
    const { locMemo } = useLocalMemo();
    const timer = useTimer(props.flashSpeed ?? 1000);
    let TypeIcon = globalData.icons[props.type];
    if (props.flash && TypeIcon)
        timer(() => {
            if (flash != props.flash)
                setFlash(props.flash)
            else setFlash(props.color)
        })

    let stl: any = locMemo(() => {
        let d = flatStyle(props.style);
        if (flash)
            d.color = flash;
        return d;
    }, props.style, flash);

    if (TypeIcon == undefined) {
        console.warn(`Icon type ${props.type} not found`, "please set ThemeContainer.icons to your exported icons");
        return null;
    }
    TypeIcon.displayName = props.type;
    let Ico: (props: IConProps) => React.ReactNode = styledItems[props.type] ?? (styledItems[props.type] = CreateView<any, any>(TypeIcon, "Icon"));
    // console.log(Ico, props.type)


    return (
        <Ico {...props} style={stl} />
    );
};