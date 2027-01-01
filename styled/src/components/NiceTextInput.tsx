
import State from "react-smart-state";
import { Loader, Opacity } from "lucide-react-native"
import { Search, X } from "lucide-react-native";
import { useLocalMemo, useTimer } from "../hooks";
import { TextInput, TouchableOpacity, View } from "./ReactNativeComponents";
import { LibIcon } from "./Icon";
import { NiceTextInputProps } from "../Typse";
import { useEffect, useRef } from "react";
import { Platform } from "react-native";


export const NiceTextInput = ({ searchIcon, showLoader, searchIconCss, hideIcon, containerCss, loadingElement, clearIcon, autoFocus, ...props }: NiceTextInputProps) => {
    const state = State({
        hasFocus: false,
        autoFocus: Boolean(autoFocus)
    }).build();
    const { locMem } = useLocalMemo();
    const hasValue = Boolean(props.value || props.defaultValue);
    const refInput = useRef<typeof TextInput>(null);
    const focusTimer = useTimer(50);
    useEffect(() => {
        if (!autoFocus) return;

        focusTimer(() => {
            if (Platform.OS === "web") {
                // React Native Web's underlying DOM node supports `preventScroll: true`
                (refInput.current as any)?.focus?.({ preventScroll: true });
            } else {
                refInput.current?.focus?.();
            }
        });
    }, [autoFocus]);


    return (
        <View css={locMem(x => x.join("fl-1 he-30 bac-transparent bor-5 bow-1 boc-gray fld-row juc-center ali-center").if(state.hasFocus, x => x.join("boc-blue")).joinRight(containerCss), containerCss, state.hasFocus)}>
            <LibIcon
                ifTrue={searchIcon === undefined && hideIcon !== true}
                name={Search} size={20}
                css={locMem(x => x.join("mal-5 par-2").joinRight(searchIconCss), searchIconCss)} />
            {hideIcon ? searchIcon?.(showLoader, state.hasFocus) ?? null : null}
            <TextInput {...props}
                ref={refInput}
                onFocus={locMem((e) => {
                    state.hasFocus = true;
                    props.onFocus?.(e);
                }, props.onFocus)}

                onBlur={locMem((e) => {
                    state.hasFocus = false;
                    props.onBlur?.(e);
                }, props.onBlur)}
                underlineColorAndroid="transparent"
                placeholder={props.placeholder ?? "Search..."}
                placeholderTextColor={props.placeholderTextColor ?? "gray"}
                onChangeText={locMem((txt) => {
                    props.onChangeText?.(txt);
                }, props.onChangeText)}
                css={locMem(x => x.join("bow-0 fl-1 miw-0 he-100% ous-none fow-500").joinRight(props.css), props.css)} />
            <View css="fld-row bac-transparent wi-41 he-100% ov-hidden ._center">
                <LibIcon
                    ifTrue={loadingElement === undefined}
                    style={locMem({ opacity: showLoader ? 1 : 0 }, showLoader)}
                    css="le-7 po-relative"
                    name={Loader}
                    color="black"
                    flash={showLoader == false ? undefined : "transparent"}
                    flashSpeed={100}
                    size={20} />
                {loadingElement?.(showLoader, state.hasFocus) ?? null}
                <TouchableOpacity style={{
                    opacity: !hasValue ? 0 : 1
                }} pointerEvents={hasValue ? "auto" : "none"}
                    onPress={locMem(() => {
                        refInput.current?.clear();
                        props.onChangeText?.("")
                    }, props.onChangeText)}>
                    <LibIcon ifTrue={clearIcon === undefined} name={X} size={20} css="pal-5 par-2" />
                    {clearIcon?.(showLoader, state.hasFocus) ?? null}
                </TouchableOpacity>
            </View>
        </View>
    )
}