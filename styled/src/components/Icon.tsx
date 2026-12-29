import * as React from "react";
import { IConProps } from "../Typse";
import { CreateView, CreateViewWithMem } from "./helper";
import { useLocalMemo, useTimer } from "../hooks";
import { flatStyle } from "../config";
import { globalData } from "../theme/ThemeContext";
import { ColorValue } from "react-native";

// Use a WeakMap so component references are cached cleanly without string collisions
const styledItems = new WeakMap<any, React.ComponentType<any>>();

export const Icon = ({ flash, flashSpeed, ...props }: IConProps) => {
    const [xflash, setFlash] = React.useState<ColorValue | undefined>(undefined);
    const { locMemo } = useLocalMemo();
    const timer = useTimer(flashSpeed ?? 1000);

    if (!(props as any).internal && globalData.icons) {
        return globalData.icons(props);
    }

    const TypeIcon: any = props.name;

    if (flash && TypeIcon) {
        timer(() => {
            setFlash((prev) => (prev !== flash ? flash : props.color));
        });
    }

    const activeColor = xflash ?? props.color;

    const stl: any = locMemo(() => {
        const d = flatStyle(props.style);
        if (activeColor) {
            d.color = activeColor;
        }
        return d;
    }, props.style, activeColor);

    if (!TypeIcon) {
        if (__DEV__) {
            console.warn(
                `[Icon] Icon component not provided. Pass a LucideIcon to "name" or set ThemeContainer.icons.`
            );
        }
        return null;
    }

    // Cache per LucideIcon component reference using WeakMap
    let Ico = styledItems.get(TypeIcon);
    if (!Ico) {
        TypeIcon.displayName = TypeIcon.displayName || props.type || "Icon";
        Ico = CreateViewWithMem<any, any>(TypeIcon, "Icon");
        styledItems.set(TypeIcon, Ico);
    }

    return <Ico {...props} color={activeColor} style={stl} />;
};

export const LibIcon = (props: IConProps) => {
    return <Icon {...props} internal={"true"} />
}
