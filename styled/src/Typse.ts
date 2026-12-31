import { TouchableOpacityProps, TextInputProps, TextProps, ColorValue, OpaqueColorValue, ImageStyle, View, ViewProps, ActivityIndicatorProps, ScrollViewProps, NativeSyntheticEvent, NativeScrollEvent, Easing } from "react-native";
import * as ReactNative from "react-native"
import { CSSStyle } from "./CSS/CSSStyle"
import * as React from "react";
import { Portals } from "./cls";


export interface LucideProps {
    size?: number | string;
    color?: string;
    strokeWidth?: number;
    nonScalingStroke?: boolean;
    [key: string]: any;
}




export type LucideIcon = React.ForwardRefExoticComponent<any> | Record<string, any>;

export const StyledKey = "StyledKey";
interface NodeProps extends Record<string, any> {
    _viewId: string;
    _parent_viewId?: string;
    _elementIndex?: number;
    css?: any;
    style?: any;
}

export type MethodsRecord<P> = {
    [key: string]: (latestProps: P) => any | Promise<any>;
}

export type Prettify<T> = { [K in keyof T]: T[K] } & {};

export type Generic<K extends string, V = any> = Prettify<
    {
        [P in K as P extends `${string}?` ? never : P]: V;
    } & {
        [P in K as P extends `${infer Key}?` ? Key : never]?: V;
    }
>;


export type TextOrNode<T> = T | (string & {})

export type ElementTool = {
    name: string;
    children?: any[];
    readOnlyProps?: string[],
    props: NodeProps
}

export class IParent {
    index?: number;
    total?: number;
    parent?: IParent;
    childrenPaths: Map<string, { type: string, index: number, typeIndex: number }> = new Map()
    classPath: string[] = [];
    props: Record<string, any> = {};
    type: string = "";

    getKey(...args) {
        return args.join("|");
    }

    reg(type: string, index: number) {
        let key = this.getKey(type, index);
        if (!this.childrenPaths.has(key))
            this.childrenPaths.set(key, { type, index, typeIndex: Array.from(this.childrenPaths.values()).filter(x => x.type == type).length });
    }

    unreg(type: string, index: number) {

        this.childrenPaths.delete(this.getKey(type, index));

    }
}


export type IPositionContext = {
    index?: number;
    parentId?: string;
    typeName?: string;
}

export type VirtualItemSize = {
    size: number | "EstimatedItemSize";
    overscanCount?: number; // default 30 this is so there is no lags 
};

type TextCustomInputProps = StyledProps & TextInputProps & {
    mode: "Outlined" | "Flat" | "Normal"
}



export type CustomAnimatedValue = {
    _raw?: any;
    _offset?: any;
    value?: number; // Optional so Reanimated axis doesn't trigger render-read warnings
    getValue?: () => number;
    setValue: (v: number) => void;
    setOffset: (o: number) => void;
    flattenOffset: () => void;
    extractOffset: () => void;
    stopAnimation: (callback?: (value: number) => void) => void;
    interpolate: (config: any) => any;
};

// Allows Animated.Value, AnimatedInterpolation, CustomAnimatedValue, or SharedValue on ANY ViewStyle prop
export type ExtendedAnimatedStyle<T> = {
    [K in keyof T]?: T[K] extends Array<infer U>
        ? Array<ExtendedAnimatedStyle<U>>
        : T[K] | ReactNative.Animated.Value | ReactNative.Animated.AnimatedInterpolation<string | number> | CustomAnimatedValue | { readonly value: any };
};

export type AnimatedViewStyle = ReactNative.StyleProp<
    ReactNative.Animated.WithAnimatedValue<ReactNative.ViewStyle> | ExtendedAnimatedStyle<ReactNative.ViewStyle>
>;

export type ViewStyle = ReactNative.StyleProp<ReactNative.ViewStyle>;
export type TextStyle = ReactNative.StyleProp<ReactNative.TextStyle>;
export type ICSS = {
    props: string[]; // .button etc
}


export type InternalStyledProps = StyledProps & {
    readonly View: any;
    readonly viewPath: string;
    readonly fullParentPath?: string;
    readonly classNames?: string[];
}

export type MouseProps = {
    onMouseEnter?: (event: React.MouseEvent<any>) => void;
    onMouseLeave?: (event: React.MouseEvent<any>) => void;
    onMouseMove?: (event: React.MouseEvent<any>) => void;
    onMouseDown?: (event: React.MouseEvent<any>) => void;
    onMouseUp?: (event: React.MouseEvent<any>) => void;
    onContextMenu?: (event: React.MouseEvent<any>) => void;
};


export type CSS_String = string | ((css: CSSStyle) => CSSStyle);

export type NiceTextInputProps = ReactNative.TextInputProps & StyledProps & {
    showLoader?: boolean;
    searchIconCss?: CSS_String;
    containerCss?: CSS_String;
    searchIcon?: (loading?: boolean, hasfocus?: boolean) => React.ReactElement;
    loadingElement?: (loading?: boolean, hasfocus?: boolean) => React.ReactElement;
    clearIcon?: (loading?: boolean, hasfocus?: boolean) => React.ReactElement;
}

export type Rule = {
    selectors: string[];
    style: Record<string, any>,
    parsedSelector: SelectorPart[][]
};

export type StyleContextType = {
    rules: Rule[];
    path: string[];
    parent?: IParent;
};

export type SelectorPart = {
    type: string;
    pseudos?: { name: string; arg?: string | SelectorPart[][]; }[];
    relation?: "descendant" | "child";
    attrs?: { key: string; op?: string; value?: string }[];
};

export type GenericCSS<A, B = CSS_String, C = {}, D = {}, E = {}> = A | B | C | D | E;


export type StyledProps = {
    css?: CSS_String;
    ifTrue?: ((() => boolean) | boolean);
    style?: ViewStyle | TextStyle;
    id?: string;
    inspectDisplayName?: string;
    logGeneratedCSS?: { logIdentifier?: string; }
};

export type AnimatedStyledProps = Omit<StyledProps, "style"> & {
    style?: AnimatedViewStyle;
}
export type IConType =
    | 'AntDesign'
    | 'Entypo'
    | 'EvilIcons'
    | 'Feather'
    | 'FontAwesome'
    | 'FontAwesome5'
    | 'FontAwesome6'
    | 'Fontisto'
    | 'Foundation'
    | 'Ionicons'
    | 'MaterialCommunityIcons'
    | 'MaterialIcons'
    | 'Octicons'
    | 'SimpleLineIcons'
    | 'Zocial';

export type IConProps = StyledProps & LucideProps & {
    //** type is only used when using IThemeContext.icons for custom build */
    type?: IConType | (string & {});
    name: LucideIcon | (string & {});
    fill?: string | OpaqueColorValue;
    color?: string | OpaqueColorValue;
    size?: number;
    borderRadius?: number;
    flash?: ColorValue;
    flashSpeed?: number;
}

export type ButtonProps = {
    text?: TextOrNode<React.ReactNode>;
    icon?: React.ReactNode;
    textCss?: CSS_String;
    disabled?: ((() => boolean) | boolean);
    whilePressed?: () => void;
    whilePressedDelay?: number;
} & StyledProps & Omit<TouchableOpacityProps, "children"> & MouseProps;

export type IExtraThemeContext = {
    injectStyle: (style: object) => void
}

export type IThemeContext = {
    /** selectedThemeIndex */
    selectedIndex: number;
    /** All themes eg black, light themes, it is a list of NestedStyleSheets */
    themes: { [key: string]: number }[],
    /**
     * This will always be loaded and its style could also be overridden by selected theme
     */
    defaultTheme?: { [key: string]: any };

    /**
        cache the parsed style, right now its cached on start, on web its smater to use somthing like 
        @react-native-async-storage/async-storage to save and retrieve the parsed styles
     */
    storage?: CSSStorage;

    /** Use your own custom Icons
     * for expo simple import * as Icons from "@expo/vector-icons";
     * icons={(p)=> your icons}
     */
    icons?: (props: IConProps) => React.ReactElement;

    /** Used by the parser only */
    readonly systemThemes?: Record<string, any>;
    /**
     * this will update the whole app each time a resize is made.
     */
    triggerAppUpdateOnWindowResize?: boolean;
}

export type InternalThemeContext = {
    containerSize: () => Size
}

export type Size = {
    height: number;
    width: number;
    fontScale?: number;
    scale?: number;
    y?: number;
    x?: number;
    px?: number;
    py?: number;
}

export type EventListener = {
    remove: () => void;
}

export type CssSize = "xs" | "sm" | "full";

export type GlobalState = {
    activePan: boolean;
    panEnabled: boolean,
    screen: Size;
    window: Size;
    containerSize: Size;
    storage: CSSStorage;
    tStorage: CSSStorage;
    dynamicGeneratedStyle?: Record<string, any>;
    themeIndex: number;
    icons?: (props: IConProps) => React.ReactElement,
    portals: Portals;
    appStart: () => EventListener[];
    alertViewData: {
        alert: (props: AlertViewProps | string) => void;
        confirm: (props: AlertViewProps | string) => Promise<boolean>;
        toast: (props: ToastProps | string) => void;
        data?: AlertViewFullProps;
        toastData?: ToastProps;
    }
}

type Percentage = `${number}%` | number;
export type AnimationStyle = "Scale" | "Opacity";

export type ValidEasingKey = ((value: number) => number) | {
    [K in keyof typeof Easing]: (typeof Easing)[K] extends (value: number) => number ? K : never;
}[keyof typeof Easing];

export type ModalProps = {
    isVisible: boolean;
    onHide: () => void;
    disableBlurClick?: boolean;
    addCloser?: boolean;
    header?: TextOrNode<React.ReactNode>;
    headerContainerStyle?: CSS_String;
    children: React.ReactNode | React.ReactNode[];
    style?: ViewStyle;
    css?: CSS_String;
    speed?: number;
    animationStyle?: AnimationStyle;
    easing?: ValidEasingKey;
}

export type ActionSheetProps = Omit<ModalProps, "animationStyle" | "header" | "headerContainerStyle"> & {
    size: Percentage | "content";
    lazyLoading?: boolean;
    //** this is calculated based on size default 40% */
    closeThreshold?: Percentage;
    handleStyle?: GenericCSS<ViewStyle, CSS_String>;
    handleButtonStyle?: GenericCSS<ViewStyle, CSS_String>;
    position?: "Bottom" | "Top" | "Left" | "Right";
    dragHandler?: "Header" | "All" // default is header
}


export type AlertViewAlertProps = {
    message: TextOrNode<React.ReactNode>;
    size?: CssSize;
    title?: TextOrNode<React.ReactNode>;
    okText?: TextOrNode<React.ReactNode>;
    css?: CSS_String
}

export type ToastProps = Omit<AlertViewAlertProps, "okText"> & {
    icon?: React.ReactNode,
    loader?: boolean;
    // default is .01
    loaderCounter?: number;
    loaderBg?: ColorValue;
    type?: "Warning" | "Error" | "Info" | "Success";
    position?: "Top" | "Bottom";
    closeIcon?: React.ReactNode;
}

export type AlertViewProps = AlertViewAlertProps & {
    yesText?: TextOrNode<React.ReactNode>;
    cancelText?: TextOrNode<React.ReactNode>;
}


export type AlertViewFullProps = AlertViewProps & {
    callBack?: (answer: boolean) => void;
}


export type CheckBoxProps = StyledProps & {
    onChange?: (isChecked: boolean) => void;
    onPress?: () => void;
    label?: string;
    checked: boolean;
    disabled?: boolean;
    selectionType?: "CheckBox" | "Radio";
    checkBoxType?: "CheckBox" | "RadioButton" | "Switch";
    swtichColor?: { false: ColorValue, true: ColorValue }
    labelPostion?: "Right" | "Left"

}

export type ICheckBox<T> = React.ReactElement<T>
export type CheckBoxListChild = ICheckBox<Omit<CheckBoxProps, "selectionType" | "checkBoxType" | "onChange">>;

export type CheckBoxListProps = {
    onChange: (checkBoxes: { checked: boolean, checkBoxIndex: number }[]) => void;
    label?: string;
    children: CheckBoxListChild | CheckBoxListChild[]
} & Omit<CheckBoxProps, "checked" | "onChange">

export type MenuIcon = {
    component: any;
    props?: any;
}

type Enumerate<N extends number, Acc extends number[] = []> = Acc['length'] extends N
    ? Acc[number]
    : Enumerate<N, [...Acc, Acc['length']]>

type IntRange<F extends number, T extends number> = Exclude<Enumerate<T>, Enumerate<F>>

export type ProgressBarProps = StyledProps & {
    value: 0 | 0.1 | 0.2 | 0.3 | 0.4 | 0.5 | 0.6 | 0.7 | 0.8 | 0.9 | 1 | (number & {});
    color?: ColorValue;
    text?: string;
    speed?: number;
    children?: React.ReactNode;
}

export type MenuChildren = React.ReactNode & {
    props: TabItemProps;
}

export type TabItemProps = StyledProps & {
    icon?: MenuIcon | IConProps;
    title?: string;
    children: React.ReactNode | React.ReactNode[];
    onLoad?: () => void;
    head?: React.ReactNode;
    disableScrolling?: boolean;
}


export type TabBarProps = StyledProps & {
    children: MenuChildren | MenuChildren[];
    lazyLoading?: boolean;
    lazyLoadingEmptyView?: React.ReactElement;
    loadingText?: string | React.ReactNode;
    selectedTabIndex?: number;
    position?: "Top" | "Bottom";
    closeThreshold?: Percentage;
    onTabChange?: (index: number) => void;
    disableScrolling?: boolean;
    footer?: React.ReactNode;
    disableSwipe?: boolean;
    onSwipe?: () => boolean;
    contentStyle?: ViewStyle,
    containerViewStyle?: GenericCSS<ViewStyle, CSS_String>,
    header?: {
        style?: GenericCSS<ViewStyle, CSS_String>;
        textStyle?: GenericCSS<TextStyle, CSS_String>;
        selectedStyle?: GenericCSS<ViewStyle, CSS_String>;
        selectedTextStyle?: GenericCSS<TextStyle, CSS_String>;
        selectedIconStyle?: GenericCSS<ViewStyle, CSS_String, ImageStyle, TextStyle, ImageStyle>;
        menuItemStyle?: GenericCSS<ViewStyle, CSS_String>;
        overlayStyle?: {
            container?: GenericCSS<ViewStyle, CSS_String>;
            content?: GenericCSS<ViewStyle, CSS_String>;
        }
    }
}

export type FabProps = StyledProps & {
    position: "LeftTop" | "RightTop" | "LeftBottom" | "RightBottom";
    follow: "Window" | "Parent",
    onVisible?: () => void;
    blureScreen?: boolean;
    onPress?: (index: number) => void;
    prefix: string | React.ReactNode;
    prefixContainerStyle?: CSS_String | ViewStyle;
    children: React.ReactNode | React.ReactNode[];
}

export type DropdownItem = {
    label: string;
    value: any;
}

export type DropdownRefItem = {
    open: () => void;
    close: () => void;
    selectedValue?: void;
}

export type DropdownListProps = StyledProps & {
    items: DropdownItem[],
    lazyLoading?: boolean; // only for actionSheet
    render?: (item: DropdownItem) => React.ReactNode;
    onSelect?: (item: DropdownItem) => void;
    selectedValue?: any;
    mode?: "Modal" | "ActionSheet" | "Fold",
    dragHandler?: "Header" | "All"; // only for actionSheet
    placeHolder?: string;
    selectedItemCss?: string;
    size?: Percentage; // for Modal or ActionSheet mode
    enableSearch?: boolean;
    textInputPlaceHolder?: string;
    onSearch?: (items: DropdownItem, txt: string) => boolean;
    itemSize?: VirtualItemSize; // for bigData set itemSize for dynamic rendering, much faster
    numColumns?: number;
    updateOn?: any[]; // refresh the scrollView when those items change
}

export type CollabseProps = StyledProps & {
    defaultActive?: boolean;
    text?: TextOrNode<React.ReactNode>;
    icon?: React.ReactNode;
    headerStyle?: CSS_String | ViewStyle;
    children: React.ReactNode;
    onActiveStateChange?: (isActive: boolean) => void;
    lazyLoading?: boolean;
    onAnimationEnd?: (isActive: boolean) => void;
    animationIcon?: React.ReactNode;

}

export type LoaderRef = {
    loading: (value: boolean) => void;
}

export type LoaderProps = Omit<ActivityIndicatorProps, "animating" | "hidesWhenStopped"> & {
    loading: boolean;
    text?: string | React.ReactNode;
    children?: React.ReactNode | React.ReactNode[];
    containerProps?: StyledProps
}

export type PortalProps = StyledProps & {
    children: React.ReactNode | React.ReactNode[];
    visible?: boolean; // default = true;
    id?: string;
}

export type ButtonGroupProps = StyledProps & {
    buttons: string[],
    render?: (button: string, index: number) => React.ReactNode;
    selectMultiple?: boolean;
    selectedIndex: number[];
    onPress?: (index: number[], selectedItems: any[]) => void;
    selectedStyle?: string | ViewStyle;
    itemStyle?: (item: string, index: number) => {
        text?: string | ViewStyle;
        container?: string | ViewStyle;
    }
    itemSize?: VirtualItemSize;
    isVertical?: boolean;
    scrollable?: boolean;
    numColumns?: number;
    updateOn?: any[]; // refresh the scrollView when those items change
}

export type ToolTipRef = {
    visible: (value: boolean) => void;
}

export type ToolTipProps = StyledProps & {
    text: string | React.ReactNode;
    children: React.ReactNode;
    containerStyle?: ViewStyle | string;
    postion?: "Top" | "Bottom";
    blurBackground?: boolean;
}

export type FormItemProps = StyledProps & {
    children?: React.ReactNode | React.ReactNode[];
    title?: string | React.ReactNode;
    labelPosition?: "Left" | "Top",
    icon?: IConProps | React.ReactNode;
    infoIcon?: React.ReactNode
    info?: string;
    message?: React.ReactNode;
}

export type FormGroupProps = StyledProps & {
    title?: string | React.ReactNode;
    formStyle?: "Normal" | "Headless",
    labelPosition?: "Left" | "Top",
}

export type GenericViewProps<T, P, S = StyledProps> = P & S & MouseProps & {
    ref?: React.Ref<T>;
    [key: string]: any;
};

export type GenericView<T, P, S = StyledProps> = Omit<T, "props" | "ref"> & {
    props: GenericViewProps<T, P, S>;
};

export type PageRef = {
    readonly selectItem: (itemIndex: number) => void;
    readonly totalPages: number;
    readonly refresh: () => void;
}

export type PagerProps = StyledProps & {
    render: (item: any, index: number, selectedCss: string) => React.ReactNode;
    items: any[];
    selectedIndex?: number;
    scrollEnabled?: boolean;
    onChange?: (page: number, totalPages: number) => void;
    onSelect?: (item: any, index: number) => void;
    onEndReached?: () => void;
    horizontal?: boolean;
    renderHeader?: boolean;
    selectedStyle?: CSS_String;
    showsHorizontalScrollIndicator?: boolean;
    showsVerticalScrollIndicator?: boolean;
    onEndReachedThreshold?: number;
}

export type BlurProps = AnimatedStyledProps & Omit<TouchableOpacityProps, "style">;

export type CSSStorage = {
    delete: (key: string) => void;
    get: (key: string) => any;
    set: (key: string, item: any) => void;
    has: (key: string) => boolean;
    /** Clear All keys that start with CSSStyled_ */
    clear: () => void;
}

export type ScrollMenuProps = StyledProps & {
    children: React.ReactElement<StyledProps>[];
    horizontal?: boolean;
    selectedIndex?: number;
    onChange?: (index: number) => void;
    animate?: boolean;
    scrollViewProps?: Omit<ScrollViewProps, "style" | "contentContainerStyle" | "horizontal">;
}


export type VirtualScrollerViewRefProps = {
    scrollToIndex: (index: number, animated?: boolean) => void;
}



export type VirtualScrollerViewProps = {
    items: any[];
    renderItem?: (item: { item: any, index: number }) => React.ReactNode;
    onItemPress?: (item: { item: any, index: number }) => void | Promise<void>;
    onItemLayout?: (nativeEvent: ReactNative.LayoutChangeEvent, item: any) => void;
    initializeIndex?: number,
    itemStyle?: CSS_String | ViewStyle;
    horizontal?: boolean;
    numColumns?: number;
    itemSize?: VirtualItemSize; // for bigData set itemSize for dynamic rendering, much faster
    showsVerticalScrollIndicator?: boolean;
    showsHorizontalScrollIndicator?: boolean;
    onEndReached?: () => void;
    onScroll?: (event: NativeSyntheticEvent<NativeScrollEvent>) => void;
    onEndReachedThreshold?: number; // in pixels (default: 100)
    keyExtractor?: (item: any, index: number) => string;
    pagingEnabled?: boolean;
    scrollEventThrottle?: number; // default 16
    contentSizeTimer?: number; // default is 0, this is incase the scrollview is inside an animated view,it is smart to increase this to 200 or more
    updateOn?: any[]; // refresh the scrollView when those items change
} & StyledProps;