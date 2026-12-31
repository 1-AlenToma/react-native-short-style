import {
    Animated,
    PanResponder,
    Platform,
    View as NativeView,
    ScrollView as NativeAcrollView,
    Easing
} from "react-native";
import * as React from "react";

import { View, AnimatedView, Text, TouchableOpacity, ScrollView } from "./ReactNativeComponents";
import { ifSelector, optionalStyle } from "../config";
import { useAnimate, useLocalMemo, useTimer } from "../hooks";
import { ReAnimatedView, ReAnimatedExists, ReanimatedData } from "./SmartAnimatedView";

import { MenuChildren, MenuIcon, MouseProps, Size, TabBarProps, TabItemProps, IConProps, CSS_String } from "../Typse";
import StateBuilder from "../States";
import { Icon } from "./Icon";


export type ITabBarContext = {
    onChange: (index: number) => void;
    onMenuChange: (index?: number, menuItemWidth?: number) => void;
    selectedIndex: number;
    lazyLoading: boolean;
    props: TabBarProps;
    animated: Animated.ValueXY;
}
export const TabBarContext = React.createContext<ITabBarContext>({} as any)

export class TabView extends React.PureComponent<TabItemProps, {}> {
    render(): React.ReactNode {
        const props = this.props;
        return (
            <View inspectDisplayName="TabView" {...props} css={x => x.joinRight("TabView fl:1 wi:100% he:100% bac-transparent").joinRight(props.css)} />
        )
    }
}

export const TabBarMenu = ({ children }: { children: MenuChildren[] }) => {
    const context = React.useContext(TabBarContext);
    const position = context.props.position ?? "Bottom";
    const { locMem, locMemo, memoKey, memKey } = useLocalMemo();



    let menuItems = children.filter(
        x => x && ifSelector(x.props.ifTrue) !== false
    );

    const state = StateBuilder({
        selectedIndex: context.selectedIndex,
        manuItemSize: undefined as Size | undefined,
    }).build()

    let interpolate = locMemo(() => {
        let res = menuItems.map((_, i) => (state.manuItemSize?.width ?? i) * i);
        if (res.length <= 1)
            res = [0, 1];
        return res;
    }, [state.manuItemSize?.width, children.length, menuItems.length]);

    context.onChange = locMem((index) => {
        state.selectedIndex = index;
    })

    state.useEffect(() => {
        context.onMenuChange(undefined, state.manuItemSize.width);
    }, "manuItemSize");

    let header = locMemo(() => ({
        style: optionalStyle(context.props.header?.style),
        textStyle: optionalStyle(context.props.header?.textStyle),
        selectedStyle: context.props.header?.selectedStyle,
        selectedIconStyle: optionalStyle(context.props.header?.selectedIconStyle),
        selectedTextStyle: optionalStyle(context.props.header?.selectedTextStyle),
        menuItemStyle: context.props.header?.menuItemStyle,
        overlayStyle: {
            container: optionalStyle(context.props.header?.overlayStyle?.container),
            content: optionalStyle(context.props.header?.overlayStyle?.content)
        }
    }), context.props.header)

    const getIcon = locMem((icon: IConProps & MenuIcon | undefined, style: any, index: number) => {
        if (!icon)
            return null;
        let IconView = icon.component ?? Icon;
        let iconProps = icon.type ? icon : {}
        let propStyle = icon.props && icon.props.style ? (Array.isArray(icon.props.style) ? icon.props.style : [icon.props.style]) : [];
        const iconStyle = icon.style ? (Array.isArray(icon.style) ? icon.style : [icon.style]) : [];
        let css: CSS_String = x => x.joinLeft(icon.css ?? icon.props?.css).joinRight(state.selectedIndex == index ? header.selectedIconStyle.c : undefined);
        propStyle = [style, ...propStyle, ...iconStyle];

        if (state.selectedIndex == index) {
            propStyle.push(header.selectedIconStyle.o);
        }

        propStyle = optionalStyle(propStyle).o;
        if (state.selectedIndex == index) {
            if (propStyle.color && /(co|color)( )?(\:)/gim.test(header.selectedIconStyle.c))
                delete propStyle.color;
        }

        return (<IconView {...iconProps} {...icon.props} style={propStyle} css={css} />)

    }, header);
    if (menuItems.length <= 1) return null; // its a single View no need to display Menu Header;
    const width = (100 / menuItems.length) + "%";

    let border = (
        <AnimatedView
            css={header.overlayStyle.container.c}
            style={locMemo(() => [
                {
                    backgroundColor: "#e5313a",
                },
                header.overlayStyle.container.o,
                {
                    zIndex: 100,
                    overflow: "visible",
                    borderRadius: 2,
                    height: 3,
                    width: width,
                    transform: [
                        {
                            translateX: context.animated.x.interpolate({
                                inputRange: menuItems.map((_, i) => i),
                                outputRange: interpolate,
                                extrapolate: "clamp"
                            })
                        }
                    ]
                }], context.animated.x, header, interpolate, width)}>
            <View
                onStartShouldSetResponder={locMem(event => false)}
                onTouchStart={locMem(e => {
                    context.onMenuChange(state.selectedIndex);
                })}
                style={locMemo(() => [
                    header.overlayStyle.content.o,
                    {
                        width: "100%",
                        height: "100%"
                    },
                    position != "Top"
                        ? { bottom: "-100%" }
                        : { top: "-100%" }
                ], header, position)}
                css={`bac:yellow bow:1 boc:red bor:1 _overflow op:0.1 _abc ${header.overlayStyle.content.c}`}
            />
        </AnimatedView>
    );

    let selectedStyle: any = locMemo(() => (
        position != "Top"
            ? {
                borderTopWidth: 2,
                borderTopColor: "#ffff2d"
            }
            : {
                borderBottomWidth: 2,
                borderBottomColor: "#ffff2d"
            }), position);
    const menuText: any = locMem({
        alignSelf: "center",
        textTransform: "uppercase",
    });

    return (
        <View css={locMem(x => x.cls("_tabBarMenu").if(position == "Bottom", x => x.boTC(".co-gray300").boTW(.5), x => x.boBC(".co-gray300").boBW(.5)).joinRight(header.style.c), position, header)} style={header.style.o}>
            {position != "Top" ? border : null}
            <View css="_tabBarContainerView bac-transparent">
                {menuItems.map((x, i) => (
                    <TouchableOpacity
                        onLayout={locMem(event => {
                            let item = event.nativeEvent.layout

                            if (!item.width || isNaN(item.width))
                                return;
                            state.manuItemSize = item;

                        })}
                        css={memKey(`${i}MenuStyle`, x => x.baC(".co-transparent").cls("_menuItem").if(state.selectedIndex == i, f => f.joinRight(selectedStyle)).joinRight(header.menuItemStyle)
                            .if(state.selectedIndex == i, f => f.joinRight(header.selectedStyle)), header.menuItemStyle, header.selectedStyle, i, state.selectedIndex)}

                        key={i}
                        onPress={memKey(`${i}menuPress`, () => {
                            // state.selectedIndex = i;
                            context.onMenuChange(i);
                        }, context.onMenuChange)}>
                        {memoKey(`${i}menuIcons`, () => x.props.icon ? getIcon(
                            x.props.icon,
                            {
                                ...menuText,
                                height: i == state.selectedIndex ? 15 : 18,
                                fontSize: i == state.selectedIndex ? 15 : 18
                            }, i
                        ) : null, x.props.icon, state.selectedIndex, i)}
                        {x.props.title ? (
                            <Text numberOfLines={1} ellipsizeMode="tail"
                                style={memoKey(`${i}menuTextStyle`, () => [{ ...menuText }, header.textStyle.o, state.selectedIndex == i ? header?.selectedTextStyle.o : null], header, state.selectedIndex, i)}
                                css={`fos-sm ${state.selectedIndex == i ? header?.selectedTextStyle.o : ""} ${header.textStyle.c}`}>
                                {x.props.title}
                            </Text>
                        ) : null}
                    </TouchableOpacity>
                ))}
            </View>
            {position == "Top" ? border : null}
        </View>
    );
};