import * as React from "react";
import { View, Text, TouchableOpacity } from "./ReactNativeComponents";
import { Size, ToolTipProps, ToolTipRef } from "../Typse";
import { globalData, InternalThemeContext } from "../theme/ThemeContext";
import StateBuilder from "../States";
import { ifSelector, newId, optionalStyle, setRef } from "../config";
import { Blur } from "./Blur";
import { ReadyView } from "./ReadyView";
import { Platform } from "react-native";
import { Portal } from "./Portal";
import { useLocalMemo } from "../hooks";

export const ToolTip = React.forwardRef<ToolTipRef, ToolTipProps>((props, ref) => {

    const context = React.useContext(InternalThemeContext);
    globalData.useHook("window")
    const state = StateBuilder(() => ({
        visible: false,
        ref: undefined as typeof View | undefined,
        pos: undefined as Size | undefined,
        toolTipSize: undefined as Size | undefined,
        mounted: false,
        id: newId()
    })).ignore("ref", "pos", "toolTipSize").build();
    const { locMem } = useLocalMemo();

    setRef(ref, {
        visible: (value) => state.visible = value
    } as ToolTipRef);

    const setPostion = locMem(() => {
        if (state.ref) {
            state.ref.measureInWindow((x, y, w, h) => {
                state.pos = {
                    x: x,
                    y: y,
                    px: x,
                    py: y,
                    width: w,
                    height: h
                }
            });
        }
    })




    globalData.useEffect(() => {
        if (state.visible)
            state.visible = false;
    }, "window")

    state.useEffect(() => {
        if (!state.visible)
            state.pos = undefined;
        else setPostion();

    }, "visible")



    let left = state.pos?.x;
    let top = state.pos?.y;
    if (state.toolTipSize && state.pos) {
        left = left - (state.toolTipSize.width / 2)
        top = top + state.pos.height
        if (left + state.toolTipSize.width > globalData.window.width)
            left = globalData.window.width - (state.toolTipSize.width)
        else if (left < 0)
            left = 5
        if (!props.postion || props.postion == "Top") {
            top -= state.toolTipSize.height + (Platform.OS == "web" ? state.pos.height : 0);
            if (top < 0)
                top = 5
        }

    }

    if (ifSelector(props.ifTrue) == false)
        return null;
    const style =locMem(optionalStyle(props.containerStyle), props.containerStyle);
    return (
        <TouchableOpacity onLayout={setPostion} ref={locMem(c => {
            if (c !== state.ref as any)
                state.ref = c as any
        })} onPress={locMem(() => {
            state.visible = !state.visible;
        })} style={style.o} css={locMem(x => x.joinRight(style.c), style.c)}>
            {props.children}
            <Portal id={state.id} visible={state.visible && state.pos != undefined}>
                <View css={locMem(x => x.fillView().maW("95%").cls("_abc").pos(0, 0).baC(".co-transparent").zI(300))}>
                    <Blur css="zi:1 bac:transparent" onPress={locMem(() => state.visible = false)} />
                    <View onLayout={locMem(({ nativeEvent }) => {
                        if (!state.toolTipSize && state.visible) {
                            state.toolTipSize = nativeEvent.layout;
                        }
                    })} style={locMem([{
                        left: left,
                        top: top,
                    }], left, top)} css={locMem(x => x.joinLeft(`zi:2 bow:.5 pa:5 bor:5 flg:1 boc:#CCC mar:5`).cls("_abc", "ToolTip").op(state.toolTipSize ? 1 : 0), state.toolTipSize)}>
                        {
                            typeof props.text == "string" ? <Text selectable={true} css=".fos-sm">{props.text}</Text> : props.text
                        }
                    </View>
                </View>
            </Portal>
        </TouchableOpacity>
    )
});