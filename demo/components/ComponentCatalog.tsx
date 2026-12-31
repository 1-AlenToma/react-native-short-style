import * as React from "react";
import { useWindowDimensions, View as NativeView } from "react-native";
import {
    ActionSheet,
    AlertDialog,
    AlertView,
    AnimatedScrollView,
    AnimatedText,
    AnimatedTouchableOpacity,
    AnimatedView,
    Blur,
    Button,
    ButtonGroup,
    CheckBox,
    CheckBoxList,
    Collabse,
    DropdownList,
    Fab,
    FlatList,
    FormGroup,
    FormItem,
    Icon,
    Image,
    LibIcon,
    Loader,
    Modal,
    NiceTextInput,
    Portal,
    ProgressBar,
    ReadyView,
    ScrollMenu,
    ScrollView,
    Slider,
    SliderView,
    TabBar,
    TabView,
    Text,
    TextInput,
    ToastView,
    ToolTip,
    TouchableNativeFeedback,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
    VirtualScroller,
} from "react-native-short-style";
import { Heart } from "lucide-react-native";
import { PlayGround } from "./playGround";

type DemoState = {
    result: string;
    setResult: (value: string) => void;
    input: string;
    setInput: (value: string) => void;
    checked: boolean;
    setChecked: (value: boolean) => void;
    loading: boolean;
    setLoading: (value: boolean) => void;
    modalVisible: boolean;
    setModalVisible: (value: boolean) => void;
    sheetVisible: boolean;
    setSheetVisible: (value: boolean) => void;
    dropdownValue: number;
    setDropdownValue: (value: number) => void;
    sliderValue: number;
    setSliderValue: (value: number) => void;
    groupSelection: number[];
    setGroupSelection: (value: number[]) => void;
    tabIndex: number;
    setTabIndex: (value: number) => void;
    menuIndex: number;
    setMenuIndex: (value: number) => void;
    opacity: number;
    setOpacity: (value: number) => void;
};

type ComponentExample = {
    name: string;
    description: string;
    test: string;
    render: (state: DemoState) => React.ReactElement<any>;
};

type PropDescription = {
    name: string;
    description: string;
};

const styledProps: PropDescription[] = [
    { name: "css", description: "Short-style utility classes or a selector-based style rule." },
    { name: "style", description: "A React Native style object; it takes precedence over css-derived styles." },
    { name: "ifTrue", description: "Conditionally renders the component when the value or callback returns true." },
];
const conditionalStyledProps = styledProps.filter(prop => prop.name !== "style");

const componentProps: Record<string, PropDescription[]> = {
    View: [...styledProps, { name: "children", description: "Nested content displayed inside the layout container." }, { name: "onLayout", description: "Callback invoked when the view's size or position is measured." }],
    Text: [...styledProps, { name: "children", description: "Text or nested inline content to display." }, { name: "numberOfLines", description: "Maximum number of lines to render." }, { name: "onPress", description: "Callback invoked when the text is pressed." }],
    TextInput: [...styledProps, { name: "value / defaultValue", description: "Controlled or initial text value." }, { name: "onChangeText", description: "Callback receiving the updated text." }, { name: "placeholder", description: "Hint shown while the field is empty." }, { name: "multiline", description: "Allows entry across multiple lines." }],
    ScrollView: [...styledProps, { name: "children", description: "Scrollable content." }, { name: "horizontal", description: "Scrolls along the horizontal axis when true." }, { name: "contentContainerStyle", description: "Styles the inner container around the scrollable children." }, { name: "onScroll", description: "Callback invoked as the scroll offset changes." }],
    FlatList: [...styledProps, { name: "data", description: "Array of items to render." }, { name: "renderItem", description: "Renders an item and its index." }, { name: "keyExtractor", description: "Returns a stable key for each item." }, { name: "onEndReached", description: "Callback invoked near the end of the list." }],
    TouchableOpacity: [...styledProps, { name: "onPress", description: "Callback invoked when the touch target is pressed." }, { name: "activeOpacity", description: "Opacity applied while the target is active." }, { name: "disabled", description: "Disables touch interaction." }],
    TouchableWithoutFeedback: [...styledProps, { name: "onPress", description: "Callback invoked when the child is pressed." }, { name: "children", description: "A single child element that receives the touch handling." }],
    TouchableNativeFeedback: [...styledProps, { name: "onPress", description: "Callback invoked when the touch target is pressed." }, { name: "background", description: "Native feedback background configuration where supported." }, { name: "children", description: "The element receiving touch handling." }],
    Image: [...styledProps, { name: "source", description: "Local asset or remote image source." }, { name: "resizeMode", description: "Controls how the image fits its bounds." }, { name: "onLoad", description: "Callback invoked after the image loads." }],
    Slider: [...styledProps, { name: "minimumValue / maximumValue", description: "Lower and upper bounds of the slider." }, { name: "value", description: "Current slider value." }, { name: "step", description: "Minimum increment between slider values." }, { name: "onValueChange", description: "Callback receiving the changed value." }],
    AnimatedView: [...conditionalStyledProps, { name: "style", description: "May contain React Native Animated values for animated layout and appearance." }, { name: "children", description: "Nested content displayed inside the animated view." }],
    AnimatedText: [...conditionalStyledProps, { name: "style", description: "May contain Animated values for text styles such as opacity." }, { name: "children", description: "Text or nested inline content to display." }],
    AnimatedTouchableOpacity: [...conditionalStyledProps, { name: "onPress", description: "Callback invoked when the touch target is pressed." }, { name: "style", description: "May contain Animated values for opacity and other supported styles." }],
    AnimatedScrollView: [...conditionalStyledProps, { name: "style", description: "May contain Animated values supported by the scroll view." }, { name: "children", description: "Scrollable content." }, { name: "horizontal", description: "Scrolls along the horizontal axis when true." }, { name: "onScroll", description: "Callback invoked as the scroll offset changes." }],
    Button: [...styledProps, { name: "text", description: "Button label, as text or a React node." }, { name: "icon", description: "Optional icon rendered before the label." }, { name: "onPress", description: "Callback invoked when the button is pressed." }, { name: "disabled", description: "Disables the press action." }, { name: "whilePressed", description: "Callback repeated while the button is held." }],
    Icon: [...styledProps, { name: "name", description: "Lucide icon or icon name handled by the ThemeContainer icon renderer." }, { name: "type", description: "Optional icon family identifier for a custom icon renderer." }, { name: "size", description: "Icon size in points." }, { name: "color", description: "Icon stroke or fill color." }, { name: "flash", description: "Optional alternate color used for flashing." }],
    LibIcon: [...styledProps, { name: "name", description: "Lucide icon component to render directly." }, { name: "size", description: "Icon size in points." }, { name: "color", description: "Icon stroke or fill color." }, { name: "flash", description: "Optional alternate color used for flashing." }],
    Modal: [{ name: "isVisible", description: "Controls whether the modal is shown." }, { name: "onHide", description: "Callback invoked when the modal closes." }, { name: "header", description: "Optional title or custom header content." }, { name: "addCloser", description: "Displays a close control in the header." }, { name: "disableBlurClick", description: "Prevents tapping the backdrop from closing the modal." }, { name: "animationStyle", description: "Uses Scale or Opacity for the entrance and exit animation." }, { name: "css / style", description: "Styles the modal content container." }],
    ActionSheet: [{ name: "isVisible", description: "Controls whether the sheet is shown." }, { name: "onHide", description: "Callback invoked when the sheet closes." }, { name: "size", description: "Sheet extent as a percentage or the value content." }, { name: "position", description: "Screen edge the sheet enters from: Top, Bottom, Left, or Right." }, { name: "dragHandler", description: "Allows dragging from the header or from all sheet content." }, { name: "closeThreshold", description: "Drag distance needed to dismiss the sheet." }, { name: "lazyLoading", description: "Defers rendering sheet content until it is opened." }, { name: "disableBlurClick", description: "Prevents tapping the backdrop from closing the sheet." }, { name: "children", description: "Content rendered inside the sheet." }],
    AlertView: [{ name: "props", description: "No public props; this internal renderer is mounted by ThemeContainer for AlertDialog.alert and AlertDialog.confirm." }],
    AlertDialog: [{ name: "alert(props)", description: "Displays a message with optional title, size, and css; resolves when dismissed." }, { name: "confirm(props)", description: "Displays a yes/no prompt with optional title, yesText, cancelText, size, and css; resolves to a boolean answer." }, { name: "toast(props)", description: "Displays a notification with title, message, type, position, icon, loader, loaderCounter, loaderBg, closeIcon, and css." }],
    FormGroup: [...styledProps, { name: "title", description: "Optional heading for the group." }, { name: "formStyle", description: "Uses Normal or Headless group styling." }, { name: "labelPosition", description: "Default label position for child FormItems: Left or Top." }, { name: "children", description: "FormItem elements arranged in the group." }],
    FormItem: [...styledProps, { name: "title", description: "Field label." }, { name: "children", description: "Input or other field content." }, { name: "labelPosition", description: "Places the label Left or Top." }, { name: "icon", description: "Optional leading icon." }, { name: "info", description: "Help text shown in a tooltip." }, { name: "infoIcon", description: "Custom trigger for the help tooltip." }, { name: "message", description: "Optional message rendered below the field." }],
    CheckBoxList: [...styledProps, { name: "children", description: "CheckBox items managed by this list." }, { name: "onChange", description: "Receives each child's checked state and index." }, { name: "selectionType", description: "Allows multiple selections or a single radio-style selection." }, { name: "checkBoxType", description: "Renders children as CheckBox, RadioButton, or Switch controls." }, { name: "label", description: "Optional list heading." }, { name: "disabled", description: "Disables all child controls." }],
    CheckBox: [...styledProps, { name: "checked", description: "Initial checked state." }, { name: "label", description: "Optional text displayed beside the control." }, { name: "checkBoxType", description: "Renders a CheckBox, RadioButton, or Switch." }, { name: "onChange", description: "Callback invoked when checked state changes outside a CheckBoxList." }, { name: "onPress", description: "Custom press handler; when supplied, it handles the press instead of toggling automatically." }, { name: "disabled", description: "Prevents the control from changing." }, { name: "labelPostion", description: "Places the label Left or Right (property spelling follows the API)." }],
    TabBar: [...styledProps, { name: "children", description: "TabView pages to display." }, { name: "selectedTabIndex", description: "Index of the selected page." }, { name: "onTabChange", description: "Callback invoked when the selected tab changes." }, { name: "position", description: "Places the tab header at the Top or Bottom." }, { name: "lazyLoading", description: "Defers rendering inactive tab content." }, { name: "disableSwipe", description: "Disables changing tabs by swiping." }, { name: "useReanimated", description: "Uses the Reanimated tab implementation when true." }, { name: "header", description: "Custom styles for the tab header and selected item." }],
    TabView: [...styledProps, { name: "title", description: "Label shown for this tab in the parent TabBar." }, { name: "icon", description: "Optional tab icon." }, { name: "children", description: "Content displayed when the tab is selected." }, { name: "onLoad", description: "Callback invoked when the tab loads." }, { name: "disableScrolling", description: "Disables scrolling within this tab." }],
    ProgressBar: [...styledProps, { name: "value", description: "Progress between 0 and 1." }, { name: "color", description: "Fill color for the progress indicator." }, { name: "speed", description: "Animation speed in milliseconds." }, { name: "children", description: "Optional content layered over the bar." }],
    SliderView: [...styledProps, { name: "value", description: "Current slider value." }, { name: "minimumValue / maximumValue", description: "Lower and upper slider bounds." }, { name: "step", description: "Minimum value increment." }, { name: "onValueChange", description: "Callback receiving the slider value array." }, { name: "enableButtons", description: "Adds decrement and increment buttons." }, { name: "showValue", description: "Displays the current value and maximum." }, { name: "disableValuePreview", description: "Hides the value preview above the thumb." }],
    Fab: [...styledProps, { name: "position", description: "One of LeftTop, RightTop, LeftBottom, or RightBottom." }, { name: "follow", description: "Attaches the FAB to the Window or its Parent." }, { name: "prefix", description: "Main trigger content, typically an icon or plus sign." }, { name: "children", description: "Actions revealed when the trigger is opened." }, { name: "blureScreen", description: "Controls whether opening the FAB blurs the background." }, { name: "prefixContainerStyle", description: "Style for the main trigger container." }, { name: "onPress", description: "Callback invoked with the selected action index." }, { name: "onVisible", description: "Optional callback for visibility changes." }],
    ToastView: [{ name: "props", description: "No public props; ThemeContainer mounts this renderer. Use AlertDialog.toast to display a toast." }],
    DropdownList: [...styledProps, { name: "items", description: "Options containing label and value fields." }, { name: "selectedValue", description: "Value of the selected option." }, { name: "onSelect", description: "Callback invoked with the selected option." }, { name: "mode", description: "Displays choices in Modal, ActionSheet, or Fold mode." }, { name: "placeHolder", description: "Text shown before an option is selected." }, { name: "enableSearch", description: "Adds a text field to filter choices." }, { name: "size", description: "Maximum modal or action-sheet size." }, { name: "render", description: "Custom renderer for an option." }, { name: "itemSize", description: "Virtualized item size settings for large lists." }],
    Collabse: [...styledProps, { name: "text", description: "Header label." }, { name: "icon", description: "Optional leading header icon." }, { name: "children", description: "Content revealed when expanded." }, { name: "defaultActive", description: "Starts expanded when true." }, { name: "onActiveStateChange", description: "Callback invoked when expanded state changes." }, { name: "lazyLoading", description: "Defers child rendering until first expansion." }, { name: "animationIcon", description: "Custom icon used to indicate the expanded state." }],
    Loader: [...styledProps, { name: "loading", description: "Shows the loading overlay when true." }, { name: "text", description: "Optional message displayed with the activity indicator." }, { name: "children", description: "Content displayed beneath the overlay." }, { name: "containerProps", description: "Additional css and style for the outer container." }, { name: "color / size", description: "Native activity-indicator color and size." }],
    Portal: [...styledProps, { name: "children", description: "Content moved to the ThemeContainer portal layer." }, { name: "visible", description: "Controls whether portal content is displayed; defaults to true." }, { name: "id", description: "Optional stable identifier for the portal entry." }],
    ButtonGroup: [...styledProps, { name: "buttons", description: "Labels for the selectable items." }, { name: "selectedIndex", description: "Indexes of the selected items." }, { name: "onPress", description: "Receives selected indexes and values after a selection." }, { name: "selectMultiple", description: "Allows multiple selections when true." }, { name: "render", description: "Custom item renderer." }, { name: "isVertical", description: "Arranges items vertically when true." }, { name: "numColumns", description: "Number of columns in a grid layout." }, { name: "scrollable", description: "Uses a virtualized scrolling list for the options." }],
    ToolTip: [...styledProps, { name: "children", description: "Element that toggles the tooltip when pressed." }, { name: "text", description: "Tooltip content." }, { name: "postion", description: "Preferred tooltip position: Top or Bottom (property spelling follows the API)." }, { name: "blurBackground", description: "Shows a blurred backdrop while the tooltip is open." }, { name: "containerStyle", description: "Style for the tooltip trigger container." }],
    Blur: [...styledProps, { name: "onPress", description: "Optional callback that makes the overlay respond to presses." }, { name: "activeOpacity", description: "Touch opacity used when the blur view is pressable." }],
    VirtualScroller: [...styledProps, { name: "items", description: "Data items to render." }, { name: "renderItem", description: "Renders each item and its index." }, { name: "onItemPress", description: "Callback invoked with the pressed item and index." }, { name: "itemSize", description: "Optional fixed or estimated item size and overscan count." }, { name: "numColumns", description: "Number of items rendered per row." }, { name: "horizontal", description: "Scrolls horizontally when true." }, { name: "initializeIndex", description: "Initial item index to scroll into view." }, { name: "keyExtractor", description: "Returns a stable key for each item." }],
    ReadyView: [...styledProps, { name: "children", description: "Content rendered after the first layout measurement." }, { name: "timeout", description: "Delay before the measured layout state updates." }, { name: "onLayout", description: "Callback invoked after layout measurement." }],
    NiceTextInput: [...styledProps, { name: "value / defaultValue", description: "Controlled or initial text value." }, { name: "onChangeText", description: "Callback receiving the updated text." }, { name: "placeholder", description: "Hint shown while the field is empty." }, { name: "showLoader", description: "Shows the loading indicator." }, { name: "searchIcon", description: "Custom search icon renderer." }, { name: "clearIcon", description: "Custom clear icon renderer." }, { name: "searchIconCss / containerCss", description: "Styles the search icon and outer input container." }, { name: "loadingElement", description: "Custom loading indicator renderer." }, { name: "autoFocus", description: "Focuses the input after mount." }],
    ScrollMenu: [...styledProps, { name: "children", description: "Pages to scroll between." }, { name: "horizontal", description: "Scrolls horizontally when true; otherwise vertically." }, { name: "selectedIndex", description: "Index of the selected page." }, { name: "onChange", description: "Callback invoked when the selected page changes." }, { name: "animate", description: "Animates programmatic page changes when true." }, { name: "scrollViewProps", description: "Additional props forwarded to the inner scroll view." }],
};

const rows = ["First row", "Second row", "Third row"];
const listItems = Array.from({ length: 20 }, (_, index) => `Virtual item ${index + 1}`);
const dropdownItems = [
    { label: "Apple", value: 1 },
    { label: "Orange", value: 2 },
    { label: "Pear", value: 3 },
];

const examples: ComponentExample[] = [
    {
        name: "View",
        description: "A styled React Native layout container. Add utility classes or selector-based CSS with the css prop.",
        test: "Tap the panel to verify its event handler.",
        render: state => (
            <TouchableOpacity onPress={() => state.setResult("View panel pressed.")}>
                <View css="pa-15 bor-5 bac-blue">
                    <Text css="co-white">Styled View — tap to test</Text>
                </View>
            </TouchableOpacity>
        ),
    },
    {
        name: "Text",
        description: "A text primitive that accepts the library's css selectors and shorthand styles.",
        test: "Tap the text to verify its handler.",
        render: state => (
            <Text onPress={() => state.setResult("Text pressed.")} css="co-blue fow-bold fos-lg">
                Tap this styled text
            </Text>
        ),
    },
    {
        name: "TextInput",
        description: "A React Native text input enhanced with the css prop for consistent styling.",
        test: "Type into the field and verify the value shown below updates.",
        render: state => (
            <>
                <TextInput
                    value={state.input}
                    onChangeText={value => {
                        state.setInput(value);
                        state.setResult(`TextInput contains ${value.length} character(s).`);
                    }}
                    placeholder="Type a value"
                    css="pa-10 bow-1 bor-5"
                />
                <Text css="mat-5">Value: {state.input || "(empty)"}</Text>
            </>
        ),
    },
    {
        name: "ScrollView",
        description: "A styled scroll container for content that should be laid out together and scrolled as a unit.",
        test: "Scroll the list and tap an item.",
        render: state => (
            <ScrollView css="he-150">
                {rows.concat(rows, rows).map((row, index) => (
                    <TouchableOpacity key={index} onPress={() => state.setResult(`${row} tapped.`)}>
                        <Text css="pa-10 bobw-1">{row} {index + 1}</Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>
        ),
    },
    {
        name: "FlatList",
        description: "A styled React Native FlatList for rendering larger or changing collections efficiently.",
        test: "Tap a row and confirm the selected row is reported.",
        render: state => (
            <FlatList
                data={rows.concat(rows)}
                keyExtractor={(item, index) => `${item}-${index}`}
                renderItem={({ item, index }) => (
                    <TouchableOpacity onPress={() => state.setResult(`${item} ${index + 1} selected.`)}>
                        <Text css="pa-8 bobw-1">{item} {index + 1}</Text>
                    </TouchableOpacity>
                )}
                style={{ height: 150 }}
            />
        ),
    },
    {
        name: "TouchableOpacity",
        description: "A styled touch target with opacity feedback for actions and selectable content.",
        test: "Press the button to increment the recorded interaction.",
        render: state => (
            <TouchableOpacity onPress={() => state.setResult("TouchableOpacity received a press.")} css="pa-12 bac-blue bor-5">
                <Text css="co-white">Press here</Text>
            </TouchableOpacity>
        ),
    },
    {
        name: "TouchableWithoutFeedback",
        description: "A styled touch target with the TouchableWithoutFeedback prop surface, useful when the child provides its own response.",
        test: "Tap the child area to trigger its press handler.",
        render: state => (
            <TouchableWithoutFeedback onPress={() => state.setResult("TouchableWithoutFeedback received a press.")}>
                <View css="pa-12 bac-gray bor-5">
                    <Text>Tap this feedback-free area</Text>
                </View>
            </TouchableWithoutFeedback>
        ),
    },
    {
        name: "TouchableNativeFeedback",
        description: "A styled touch target with the TouchableNativeFeedback prop surface for native touch interactions.",
        test: "Tap the action and verify the event is reported.",
        render: state => (
            <TouchableNativeFeedback onPress={() => state.setResult("TouchableNativeFeedback received a press.")}>
                <View css="pa-12 bac-green bor-5">
                    <Text css="co-white">Tap to test</Text>
                </View>
            </TouchableNativeFeedback>
        ),
    },
    {
        name: "Image",
        description: "A styled React Native image that can be sized and decorated using css and native image props.",
        test: "Confirm the bundled demo image renders at its styled size.",
        render: () => <Image source={require("../assets/icon.png")} css="wi-100 he-100 bor-10" />,
    },
    {
        name: "Slider",
        description: "The lower-level styled slider primitive, with the native slider props exposed directly.",
        test: "Move the thumb and check the displayed value.",
        render: state => (
            <>
                <Slider
                    animationType="spring"
                    minimumValue={0}
                    maximumValue={100}
                    value={state.sliderValue}
                    onValueChange={value => {
                        const next = Array.isArray(value) ? value[0] : value;
                        state.setSliderValue(next);
                        state.setResult(`Slider value: ${Math.round(next)}.`);
                    }}
                />
                <Text>Value: {Math.round(state.sliderValue)}</Text>
            </>
        ),
    },
    {
        name: "AnimatedView",
        description: "A styled Animated.View wrapper that accepts animated-compatible styles alongside css.",
        test: "Toggle opacity to verify the animated style updates.",
        render: state => (
            <>
                <Button text="Toggle opacity" onPress={() => state.setOpacity(state.opacity === 1 ? 0.35 : 1)} />
                <AnimatedView style={{ opacity: state.opacity }} css="wi-100 he-50 bac-purple" />
            </>
        ),
    },
    {
        name: "AnimatedText",
        description: "A styled Animated.Text wrapper for animatable text with library styling support.",
        test: "Toggle opacity and verify the text changes its appearance.",
        render: state => (
            <>
                <Button text="Toggle opacity" onPress={() => state.setOpacity(state.opacity === 1 ? 0.35 : 1)} />
                <AnimatedText style={{ opacity: state.opacity }} css="fos-lg fow-bold co-blue">Animated text</AnimatedText>
            </>
        ),
    },
    {
        name: "AnimatedTouchableOpacity",
        description: "A styled animated touchable for interactive elements that also need animated styles.",
        test: "Press the touchable to update the result and opacity.",
        render: state => (
            <AnimatedTouchableOpacity
                style={{ opacity: state.opacity }}
                onPress={() => {
                    state.setOpacity(state.opacity === 1 ? 0.35 : 1);
                    state.setResult("AnimatedTouchableOpacity pressed.");
                }}
                css="pa-12 bac-blue bor-5"
            >
                <Text css="co-white">Press animated touchable</Text>
            </AnimatedTouchableOpacity>
        ),
    },
    {
        name: "AnimatedScrollView",
        description: "A styled animated scroll view for scrollable content with animation-compatible props.",
        test: "Scroll the content and tap one of its rows.",
        render: state => (
            <AnimatedScrollView style={{ maxHeight: 150 }}>
                {rows.concat(rows, rows).map((row, index) => (
                    <TouchableOpacity key={index} onPress={() => state.setResult(`${row} ${index + 1} tapped.`)}>
                        <Text css="pa-10 bobw-1">{row} {index + 1}</Text>
                    </TouchableOpacity>
                ))}
            </AnimatedScrollView>
        ),
    },
    {
        name: "Button",
        description: "A ready-to-use styled action button with text, icon, disabled, and press-and-hold options.",
        test: "Press the button and verify the result below.",
        render: state => <Button text="Test Button" onPress={() => state.setResult("Button pressed.")} />,
    },
    {
        name: "Icon",
        description: "An icon component that accepts Lucide icons or delegates to the icon renderer configured on ThemeContainer.",
        test: "Confirm the configured Expo icon renderer displays the heart.",
        render: () => <Icon type="AntDesign" name="heart" size={32} color="red" />,
    },
    {
        name: "LibIcon",
        description: "An icon rendered directly by the library, bypassing any custom ThemeContainer icon renderer.",
        test: "Confirm the Lucide heart icon renders directly.",
        render: () => <LibIcon name={Heart} size={32} color="red" />,
    },
    {
        name: "Modal",
        description: "A portal-based modal with optional header, close control, backdrop behavior, and animation.",
        test: "Open the modal and close it with the close button or backdrop.",
        render: state => (
            <>
                <Button text="Open modal" onPress={() => state.setModalVisible(true)} />
                <Modal
                    header="Modal test"
                    isVisible={state.modalVisible}
                    addCloser
                    onHide={() => state.setModalVisible(false)}
                >
                    <Text>Modal content rendered in a portal.</Text>
                </Modal>
            </>
        ),
    },
    {
        name: "ActionSheet",
        description: "A draggable portal sheet that can enter from any edge and size itself by percentage or content.",
        test: "Open the sheet, then dismiss it with the handle or backdrop.",
        render: state => (
            <>
                <Button text="Open action sheet" onPress={() => state.setSheetVisible(true)} />
                <ActionSheet
                    isVisible={state.sheetVisible}
                    onHide={() => state.setSheetVisible(false)}
                    size="50%"
                    position="Bottom"
                    dragHandler="All"
                >
                    <Text css="fos-lg fow-bold">Action sheet content</Text>
                    <Button text="Close sheet" onPress={() => state.setSheetVisible(false)} />
                </ActionSheet>
            </>
        ),
    },
    {
        name: "AlertView",
        description: "The alert renderer mounted by ThemeContainer. Use AlertDialog.alert or confirm to present its UI.",
        test: "Show an alert and dismiss it with its confirmation button.",
        render: () => (
            <Button
                text="Show alert"
                onPress={() => AlertDialog.alert({ title: "Alert test", message: "AlertView is hosted by ThemeContainer." })}
            />
        ),
    },
    {
        name: "AlertDialog",
        description: "A static API for presenting alerts, confirmation dialogs, and toast notifications through the active theme.",
        test: "Try both actions; confirm reports the chosen answer in the result area.",
        render: state => (
            <>
                <Button
                    text="Show alert"
                    onPress={() => AlertDialog.alert({ title: "Hello", message: "This alert is rendered by the demo theme." })}
                />
                <Button
                    text="Show confirm"
                    onPress={async () => {
                        const answer = await AlertDialog.confirm({ title: "Confirm test", message: "Choose Yes or No." });
                        state.setResult(`Confirm returned ${answer}.`);
                    }}
                />
                <Button
                    text="Show success toast"
                    onPress={() => AlertDialog.toast({ title: "Success", message: "Toast notification test.", type: "Success", loader: false })}
                />
            </>
        ),
    },
    {
        name: "FormGroup",
        description: "A form layout container that applies shared label placement and optional group headings to FormItems.",
        test: "Type into the field to verify the grouped form remains interactive.",
        render: state => (
            <FormGroup title="Profile" formStyle="Normal" labelPosition="Top">
                <FormItem title="Display name">
                    <TextInput
                        value={state.input}
                        onChangeText={value => {
                            state.setInput(value);
                            state.setResult("FormGroup input updated.");
                        }}
                        placeholder="Your name"
                    />
                </FormItem>
            </FormGroup>
        ),
    },
    {
        name: "FormItem",
        description: "A labeled form row that can include an icon, help tooltip, message, and arbitrary input content.",
        test: "Edit the field and verify its change handler.",
        render: state => (
            <FormItem title="Email" info="Enter a test email address.">
                <TextInput
                    value={state.input}
                    onChangeText={value => {
                        state.setInput(value);
                        state.setResult("FormItem field updated.");
                    }}
                    placeholder="name@example.com"
                />
            </FormItem>
        ),
    },
    {
        name: "CheckBoxList",
        description: "Coordinates child checkboxes for multi-select or single-select behavior and reports the selected states.",
        test: "Toggle the options and check the reported selection.",
        render: state => (
            <CheckBoxList
                selectionType="CheckBox"
                checkBoxType="CheckBox"
                onChange={items => state.setResult(`Checked options: ${items.filter(item => item.checked).map(item => item.checkBoxIndex + 1).join(", ") || "none"}.`)}
            >
                <CheckBox checked={false} label="Option one" />
                <CheckBox checked={true} label="Option two" />
            </CheckBoxList>
        ),
    },
    {
        name: "CheckBox",
        description: "A standalone checkbox, radio button, or switch control with optional label and change callback.",
        test: "Toggle the switch and verify its state is shown.",
        render: state => (
            <>
                <CheckBox
                    checked={state.checked}
                    checkBoxType="Switch"
                    label="Enable example"
                    onChange={checked => state.setChecked(checked)}
                />
                <Text>Checked: {state.checked ? "yes" : "no"}</Text>
            </>
        ),
    },
    {
        name: "TabBar",
        description: "A themed tab container that coordinates tab selection, optional swipe navigation, lazy loading, and headers.",
        test: "Switch tabs by tapping a title or swiping the content.",
        render: state => (
            <View css="he-300">
                <TabBar selectedTabIndex={state.tabIndex}
                    onTabChange={index => state.setTabIndex(index)}
                    useReanimated={false}>
                    <TabView title="Overview"><Text>Overview tab</Text></TabView>
                    <TabView title="Details"><Text>Details tab</Text></TabView>
                </TabBar>
            </View>
        ),
    },
    {
        name: "TabView",
        description: "A single page in a TabBar. It supplies a title and content for the parent tab navigation.",
        test: "Select either title to confirm the TabView content changes.",
        render: state => (
            <View css="he-300">
                <TabBar selectedTabIndex={state.tabIndex} onTabChange={index => state.setTabIndex(index)} useReanimated={false}>
                    <TabView title="First page"><Text>This is the first TabView.</Text></TabView>
                    <TabView title="Second page"><Text>This is the second TabView.</Text></TabView>
                </TabBar>
            </View>
        ),
    },
    {
        name: "ProgressBar",
        description: "An animated progress indicator whose value is normalized from 0 to 1.",
        test: "Change the slider and verify the progress bar follows its value.",
        render: state => (
            <>
                <ProgressBar value={state.sliderValue / 100} />
                <SliderView
                    animationType="spring"
                    minimumValue={0}
                    maximumValue={100}
                    step={1}
                    value={state.sliderValue}
                    showValue
                    onValueChange={value => {
                        state.setSliderValue(value[0]);
                        state.setResult(`Progress set to ${Math.round(value[0])}%.`);
                    }}
                />
            </>
        ),
    },
    {
        name: "SliderView",
        description: "A higher-level slider with optional value preview and increment/decrement buttons.",
        test: "Drag the thumb or press plus/minus to change the value.",
        render: state => (
            <>
                <SliderView
                    css="wi-300 ma-auto"
                    animationType="spring"
                    minimumValue={0}
                    maximumValue={100}
                    step={5}
                    value={state.sliderValue}
                    enableButtons
                    showValue
                    onValueChange={value => {
                        state.setSliderValue(value[0]);
                        state.setResult(`SliderView value: ${Math.round(value[0])}.`);
                    }}
                />
                <Text>Current value: {Math.round(state.sliderValue)}</Text>
            </>
        ),
    },
    {
        name: "Fab",
        description: "A floating action button that reveals related actions and can follow the window or its parent.",
        test: "Press the floating plus button, then choose one of its actions.",
        render: state => (
            <View css="he-220 wi-100% bac-gray">
                <Text>Floating action button preview</Text>
                <Fab position="RightBottom" follow="Parent" css="bac-red bor-30" prefix={<Icon type="AntDesign" size={30} css={x => x.co(".co-light")} name='plus' />} blureScreen={false}>
                    <Button text="Action one" onPress={() => state.setResult("FAB action one selected.")} />
                    <Button text="Action two" onPress={() => state.setResult("FAB action two selected.")} />
                </Fab>
            </View>
        ),
    },
    {
        name: "ToastView",
        description: "The toast renderer mounted by ThemeContainer. Present notifications through AlertDialog.toast.",
        test: "Show a toast and verify it appears over the active page.",
        render: () => (
            <Button
                text="Show toast"
                onPress={() => AlertDialog.toast({ title: "Toast test", message: "ToastView is hosted by ThemeContainer.", type: "Info", loader: false })}
            />
        ),
    },
    {
        name: "DropdownList",
        description: "A searchable selection control that can show choices in a modal, action sheet, or folded tab view.",
        test: "Choose an item and verify the selected label changes.",
        render: state => (
            <>
                <DropdownList
                    items={dropdownItems}
                    selectedValue={state.dropdownValue}
                    placeHolder="Choose a fruit"
                    mode="Modal"
                    enableSearch
                    onSelect={item => {
                        state.setDropdownValue(item.value);
                        state.setResult(`Selected ${item.label}.`);
                    }}
                />
                <Text>Selected: {dropdownItems.find(item => item.value === state.dropdownValue)?.label}</Text>
            </>
        ),
    },
    {
        name: "Collabse",
        description: "An animated collapsible section with optional leading icon, lazy content, and visibility callbacks.",
        test: "Toggle the header to expand and collapse its content.",
        render: state => (
            <Collabse text="Tap to expand" icon={<LibIcon name={Heart} size={18} />} onActiveStateChange={active => state.setResult(`Collabse ${active ? "opened" : "closed"}.`)}>
                <Text css="pa-10">Expandable content is rendered here.</Text>
            </Collabse>
        ),
    },
    {
        name: "Loader",
        description: "A loading overlay that covers child content and displays an activity indicator with optional text.",
        test: "Toggle loading and check that the overlay appears and disappears.",
        render: state => (
            <>
                <Button text={state.loading ? "Hide loader" : "Show loader"} onPress={() => state.setLoading(!state.loading)} />
                <View css="he-120 wi-100% ma-5">
                    <Loader loading={state.loading} text="Loading example...">
                        <View css="fl-1 _center bac-gray">
                            <Text>Content underneath the loader</Text>
                        </View>
                    </Loader>
                </View>
            </>
        ),
    },
    {
        name: "Portal",
        description: "Renders its children in ThemeContainer's portal layer, supporting overlays and content above the screen.",
        test: "Verify the portal content is visible in the themed portal layer.",
        render: () => (
            <Portal>
                <View css="pa-10 bac-yellow bor-5">
                    <Text>Portal content</Text>
                </View>
            </Portal>
        ),
    },
    {
        name: "ButtonGroup",
        description: "A selectable group of buttons that supports single/multiple selection, columns, and virtual scrolling.",
        test: "Select one or more entries and verify the callback output.",
        render: state => (
            <>
                <ButtonGroup
                    buttons={["Alpha", "Beta", "Gamma"]}
                    selectedIndex={state.groupSelection}
                    selectMultiple
                    onPress={(indexes, selectedItems) => {
                        state.setGroupSelection(indexes);
                        state.setResult(`Selected: ${selectedItems.join(", ") || "none"}.`);
                    }}
                />
                <Text>Selected indexes: {state.groupSelection.join(", ") || "none"}</Text>
            </>
        ),
    },
    {
        name: "ToolTip",
        description: "Shows contextual information in an anchored portal when its child is pressed.",
        test: "Press the trigger to show the tooltip, then dismiss it.",
        render: () => (
            <ToolTip text="This tooltip is positioned relative to its trigger." blurBackground>
                <Text css="co-blue fow-bold">Press for a tooltip</Text>
            </ToolTip>
        ),
    },
    {
        name: "Blur",
        description: "A styled overlay view that can optionally respond to presses, commonly used as a modal backdrop.",
        test: "Tap the overlay to confirm its press handler.",
        render: state => (
            <Blur onPress={() => state.setResult("Blur overlay pressed.")} css="he-80 wi-100% op-50 bac-gray" />
        ),
    },
    {
        name: "VirtualScroller",
        description: "Renders only visible items from a large collection, with optional fixed-size estimates and item selection.",
        test: "Scroll the virtualized list and tap a row.",
        render: state => (
            <VirtualScroller
                items={listItems}
                itemSize={{ size: 36, overscanCount: 4 }}
                style={{ height: 180 }}
                renderItem={({ item }) => <Text css="pa-8 bobw-1">{item}</Text>}
                onItemPress={({ item }) => state.setResult(`${item} selected.`)}
            />
        ),
    },
    {
        name: "ReadyView",
        description: "Waits until its layout has been measured before rendering children, useful for size-dependent content.",
        test: "Verify the content appears after the component receives its first layout.",
        render: () => (
            <ReadyView css="he-80 wi-100% pa-10 bac-gray">
                <Text>ReadyView content rendered after layout.</Text>
            </ReadyView>
        ),
    },
    {
        name: "NiceTextInput",
        description: "A search-oriented input with focus styling, optional loading indicator, and a clear control.",
        test: "Type text, then use the clear icon to reset the input.",
        render: state => (
            <>
                <NiceTextInput
                    css="pa-5"
                    value={state.input}
                    onChangeText={value => {
                        state.setInput(value);
                        state.setResult(`NiceTextInput contains ${value.length} character(s).`);
                    }}
                    placeholder="Search the demo"
                />
                <Text>Value: {state.input || "(empty)"}</Text>
            </>
        ),
    },
    {
        name: "ScrollMenu",
        description: "A page-style scroll menu that synchronizes its selected page with swipe gestures or external controls.",
        test: "Swipe between pages or use the controls to change the selected page.",
        render: state => (
            <>
                <View css="fld-row">
                    {[0, 1, 2].map(index => (
                        <Button key={index} text={`Page ${index + 1}`} onPress={() => state.setMenuIndex(index)} />
                    ))}
                </View>
                <ScrollMenu selectedIndex={state.menuIndex} onChange={index => state.setMenuIndex(index)}>
                    <View css="_center"><Text>Page one</Text></View>
                    <View css="_center"><Text>Page two</Text></View>
                    <View css="_center"><Text>Page three</Text></View>
                </ScrollMenu>
            </>
        ),
    },
];

const componentSections = [
    {
        title: "Core",
        names: ["View", "Text", "TextInput", "ScrollView", "FlatList", "TouchableOpacity", "TouchableWithoutFeedback", "TouchableNativeFeedback", "Image", "Slider", "AnimatedView", "AnimatedText", "AnimatedTouchableOpacity", "AnimatedScrollView"],
    },
    {
        title: "Controls",
        names: ["Button", "Icon", "LibIcon", "CheckBox", "CheckBoxList", "ButtonGroup", "SliderView", "ProgressBar", "DropdownList", "NiceTextInput", "FormGroup", "FormItem"],
    },
    {
        title: "Overlays",
        names: ["Modal", "ActionSheet", "AlertView", "AlertDialog", "ToastView", "Portal", "Blur", "ToolTip", "Loader", "Fab"],
    },
    {
        title: "Navigation & display",
        names: ["TabBar", "TabView", "ScrollMenu", "VirtualScroller", "Collabse", "ReadyView"],
    },
];

export const ComponentCatalog = () => {
    const [activeIndex, setActiveIndex] = React.useState<number | undefined>(-3);
    const [search, setSearch] = React.useState("");
    const [result, setResult] = React.useState("Try the example to see its result here.");
    const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
    const [input, setInput] = React.useState("");
    const [checked, setChecked] = React.useState(false);
    const [loading, setLoading] = React.useState(false);
    const [modalVisible, setModalVisible] = React.useState(false);
    const [sheetVisible, setSheetVisible] = React.useState(false);
    const [dropdownValue, setDropdownValue] = React.useState(1);
    const [sliderValue, setSliderValue] = React.useState(50);
    const [groupSelection, setGroupSelection] = React.useState<number[]>([0]);
    const [tabIndex, setTabIndex] = React.useState(0);
    const [menuIndex, setMenuIndex] = React.useState(0);
    const [opacity, setOpacity] = React.useState(1);
    const [cssVariant, setCssVariant] = React.useState(false);
    const { width } = useWindowDimensions();
    const isWide = width >= 900;

    const state: DemoState = {
        result,
        setResult,
        input,
        setInput,
        checked,
        setChecked,
        loading,
        setLoading,
        modalVisible,
        setModalVisible,
        sheetVisible,
        setSheetVisible,
        dropdownValue,
        setDropdownValue,
        sliderValue,
        setSliderValue,
        groupSelection,
        setGroupSelection,
        tabIndex,
        setTabIndex,
        menuIndex,
        setMenuIndex,
        opacity,
        setOpacity,
    };
    const visibleExamples = examples
        .map((example, index) => ({ example, index }))
        .filter(({ example }) => `${example.name} ${example.description}`.toLowerCase().includes(search.trim().toLowerCase()));
    const showPlayground = activeIndex === -4;
    const showInstallationGuide = activeIndex === -3;
    const showThemeGuide = activeIndex === -2;
    const showCssGuide = activeIndex === -1;
    const activeExample = activeIndex === undefined || activeIndex < 0 ? undefined : examples[activeIndex];
    const activeProps = activeExample ? componentProps[activeExample.name] : undefined;
    const currentIndex = activeIndex ?? 0;
    const nativeComponentNames = ["View", "Text", "TextInput", "ScrollView", "FlatList", "TouchableOpacity", "TouchableWithoutFeedback", "TouchableNativeFeedback", "Image", "Slider", "AnimatedView", "AnimatedText", "AnimatedTouchableOpacity", "AnimatedScrollView"];
    const showNavigation = isWide || mobileMenuOpen;
    const showPage = isWide || !mobileMenuOpen;
    const pageTitle = showPlayground ? "CSS playground" : showInstallationGuide ? "Installation" : showThemeGuide ? "Theme setup" : showCssGuide ? "CSS shortcuts" : activeExample?.name ?? "Component library";
    const selectPage = (index: number) => {
        setActiveIndex(index);
        setMobileMenuOpen(false);
        setResult("Try the example to see its result here.");
    };
    const matchesSearch = (name: string, description: string) =>
        `${name} ${description}`.toLowerCase().includes(search.trim().toLowerCase());

    return (
        <NativeView style={{ flex: 1, width: "100%", backgroundColor: "#ffffff" }}>
            <NativeView style={{ height: 64, flexDirection: "row", alignItems: "center", paddingHorizontal: 16, borderBottomWidth: 1, borderColor: "#e5e7eb" }}>
                {!isWide ? (
                    <Button
                        text={mobileMenuOpen ? "Close" : "Menu"}
                        onPress={() => setMobileMenuOpen(!mobileMenuOpen)}
                        css="mar-5"
                    />
                ) : null}
                <View css="fl-1">
                    <Text css="fos-sm fow-bold">react-native-short-style</Text>
                    <Text css="fos-xs co-gray">{pageTitle}</Text>
                </View>
                <TextInput
                    value={search}
                    onChangeText={setSearch}
                    placeholder="Search components and guides"
                    css="wi-280 he-40 pa-10 bow-1 bor-6 boc-gray"
                    style={{ maxWidth: isWide ? 360 : 190 }}
                />
            </NativeView>
            <NativeView style={{ flex: 1, flexDirection: "row", minHeight: 0 }}>
                {showNavigation ? (
                    <NativeView style={{
                        width: isWide ? 270 : "100%",
                        borderRightWidth: isWide ? 1 : 0,
                        borderColor: "#e5e7eb",
                        backgroundColor: "#f8fafc",
                    }}>
                        <ScrollView css="fl-1 pa-12">
                            <Text css="fos-lg fow-bold">Documentation</Text>
                            <Text css="fos-xs co-gray mat-5 mab-15">Guides and component reference</Text>
                            <Text css="fos-xs fow-bold co-gray mab-5">GETTING STARTED</Text>
                            {[
                                { name: "CSS Playground", index: -4, description: "Interactive editor for testing style maps, class rules and selectors." },
                                { name: "Installation", index: -3, description: "Install react-native-short-style, react-native-svg, configure Babel and restart Metro." },
                                { name: "Theme setup", index: -2, description: "ThemeContainer, getSystemTheme and NestedStyleSheet." },
                                { name: "CSS shortcuts", index: -1, description: "Utility tokens, selectors and style precedence." },
                            ].filter(item => matchesSearch(item.name, item.description)).map(item => (
                                <TouchableOpacity
                                    key={item.name}
                                    onPress={() => selectPage(item.index)}
                                    css={`wi-100% pa-8 bor-5 ${activeIndex === item.index ? "bac-blue" : "bac-transparent"}`}
                                >
                                    <Text css={`fos-sm ${activeIndex === item.index ? "co-white fow-bold" : "co-gray"}`}>{item.name}</Text>
                                </TouchableOpacity>
                            ))}
                            {componentSections.map(section => {
                                const sectionItems = section.names
                                    .map(name => ({ name, index: examples.findIndex(example => example.name === name) }))
                                    .filter(item => item.index >= 0 && matchesSearch(item.name, examples[item.index].description));
                                if (sectionItems.length === 0)
                                    return null;
                                return (
                                    <View key={section.title} css="mat-15">
                                        <Text css="fos-xs fow-bold co-gray mab-5">{section.title.toUpperCase()}</Text>
                                        {sectionItems.map(item => (
                                            <TouchableOpacity
                                                key={item.name}
                                                onPress={() => selectPage(item.index)}
                                                css={`wi-100% pa-8 bor-5 ${activeIndex === item.index ? "bac-blue" : "bac-transparent"}`}
                                            >
                                                <Text css={`fos-sm ${activeIndex === item.index ? "co-white fow-bold" : "co-gray"}`}>{item.name}</Text>
                                            </TouchableOpacity>
                                        ))}
                                    </View>
                                );
                            })}
                            {search.trim() && !visibleExamples.length && !matchesSearch("CSS Playground", "interactive editor style maps classes selectors") && !matchesSearch("Installation", "Expo React Native CLI react-native-svg Babel Metro") && !matchesSearch("Theme setup", "ThemeContainer getSystemTheme NestedStyleSheet") && !matchesSearch("CSS shortcuts", "tokens selectors") ? (
                                <Text css="fos-sm co-gray mat-10">No matching pages.</Text>
                            ) : null}
                        </ScrollView>
                    </NativeView>
                ) : null}
                {showPage ? (
                    <View css="fl-1 pa-10">
                        {showPlayground ? (
                            <PlayGround />
                        ) : showInstallationGuide ? (
                            <ScrollView css="fl-1">
                                <Text css="fos-xs fow-bold co-blue">GETTING STARTED</Text>
                                <Text css="title mat-8">Installation</Text>
                                <Text css="fos-sm co-gray mat-8">
                                    Install the library in an existing Expo or React Native project. react-native-svg is a required peer dependency.
                                </Text>
                                <Text css="subtitle mat-20">Expo</Text>
                                <Text css="fos-sm mat-5">
                                    Install the library, then let Expo choose a react-native-svg version compatible with your SDK.
                                </Text>
                                <NativeView style={{ marginTop: 8, padding: 14, borderRadius: 8, backgroundColor: "#f3f4f6" }}>
                                    <Text selectable style={{ fontFamily: "monospace" }} css="fos-xs .code">
                                        {"npm install react-native-short-style\nnpx expo install react-native-svg"}
                                    </Text>
                                </NativeView>
                                <Text css="subtitle mat-20">React Native CLI</Text>
                                <Text css="fos-sm mat-5">
                                    Install both packages. Run pod-install for iOS projects after installing the native dependency.
                                </Text>
                                <NativeView style={{ marginTop: 8, padding: 14, borderRadius: 8, backgroundColor: "#f3f4f6" }}>
                                    <Text selectable style={{ fontFamily: "monospace" }} css="fos-xs .code">
                                        {"npm install react-native-short-style react-native-svg\nnpx pod-install"}
                                    </Text>
                                </NativeView>
                                <Text css="subtitle mat-20">Configure Babel</Text>
                                <Text css="fos-sm mat-5">
                                    For versions newer than 1.3.3, add the style transformer to the plugins array in babel.config.js, keeping your existing presets and plugins.
                                </Text>
                                <NativeView style={{ marginTop: 8, padding: 14, borderRadius: 8, backgroundColor: "#f3f4f6" }}>
                                    <Text selectable style={{ fontFamily: "monospace" }} css="fos-xs .code">
                                        {'plugins: ["react-native-short-style/babel-style-transformer"]'}
                                    </Text>
                                </NativeView>
                                <Text css="fos-sm co-gray mat-10">
                                    After changing Babel configuration, restart Metro with a cleared cache: npx expo start -c for Expo, or npx react-native start --reset-cache for React Native CLI.
                                </Text>
                                <Text css="subtitle mat-20">Finish setup</Text>
                                <Text css="fos-sm mat-5">
                                    Wrap your app with ThemeContainer and pass a theme from getSystemTheme. Open the Theme setup guide for a complete example, including NestedStyleSheet classes and selectors.
                                </Text>
                            </ScrollView>
                        ) : showThemeGuide ? (
                            <ScrollView css="fl-1">
                                <Text css="fos-xs fow-bold co-blue">GETTING STARTED</Text>
                                <Text css="title mat-8">Theme setup</Text>
                                <Text css="fos-sm co-gray mat-8">
                                    Three pieces work together: getSystemTheme provides ready-made theme variants, ThemeContainer supplies the styling context to your app, and NestedStyleSheet defines reusable styles and selectors.
                                </Text>
                                <Text css="subtitle mat-20">1. Choose a system theme</Text>
                                <Text css="fos-sm mat-5">
                                    getSystemTheme accepts Tailwind or Bootstrap and returns a light/dark pair. Use selectedIndex to choose the active variant (0 for light, 1 for dark).
                                </Text>
                                <Text selectable css="fos-xs .code">
                                    {'const themes = getSystemTheme("Tailwind");'}
                                </Text>
                                <Text css="subtitle mat-20">2. Define reusable styles</Text>
                                <Text css="fos-sm mat-5">
                                    NestedStyleSheet.create takes class names or CSS-like selector keys and maps them to shorthand strings, React Native style objects, or style-builder functions. Write class keys without a dot (card), then apply the class with a dot-prefixed token (.card) in css.
                                </Text>
                                <Text selectable css="fos-xs .code">
                                    {'const appStyles = NestedStyleSheet.create({\n  View: "bac-white",\n  card: "pa-16 bor-8 bac-white",\n  "card > Text:first-child": "fow-bold co-blue",\n});'}
                                </Text>
                                <Text css="fos-sm mat-10">
                                    A key such as View targets components by type, so View: "bac-white" sets a default background for styled View components. This is different from the custom card class, which you attach with css=".card".
                                </Text>
                                <Text css="subtitle mat-15">Use a CSS string instead</Text>
                                <Text css="fos-sm mat-5 .code">
                                    NestedStyleSheet.create also accepts a template string containing selector blocks. PlatformStyles.ts uses this form for the library's shared component styles; keep the selector name before each brace and put shorthand rules inside.
                                </Text>
                                <Text selectable css="fos-xs .code">
                                    {'const appStyles = NestedStyleSheet.create(`\n  View {\n    bac-white\n  }\n\n  card {\n    pa-16 bor-8 bac-white\n  }\n\n  card > Text:first-child {\n    fow-bold co-blue\n  }\n`);'}
                                </Text>
                                <Text css="subtitle mat-20">3. Wrap the app once</Text>
                                <Text css="fos-sm mat-5">
                                    ThemeContainer must be above styled components. It provides the active theme and CSS selector context, and hosts shared portal, alert, and toast layers.
                                </Text>
                                <NativeView style={{ marginTop: 8, padding: 14, borderRadius: 8, backgroundColor: "#f3f4f6" }}>
                                    <Text selectable style={{ fontFamily: "monospace" }} css="fos-xs .code">
                                        {'import { NestedStyleSheet, ThemeContainer, getSystemTheme, View, Text } from "react-native-short-style";\n\nconst themes = getSystemTheme("Tailwind");\nconst appStyles = NestedStyleSheet.create({\n  View: "bac-white",\n  card: "pa-16 bor-8 bac-white",\n  "card > Text:first-child": "fow-bold co-blue",\n});\n\n<ThemeContainer\n  selectedIndex={0}\n  themes={themes}\n  defaultTheme={appStyles}\n>\n  <View css=".card">\n    <Text>Profile</Text>\n    <Text>Reusable selector styling</Text>\n  </View>\n</ThemeContainer>'}
                                    </Text>
                                </NativeView>
                                <Text css="subtitle mat-20">Babel setup</Text>
                                <Text css="fos-sm mat-5">Add the transformer so static css values and NestedStyleSheet definitions are processed during the build.</Text>
                                <Text selectable css="fos-xs .code">
                                    {'plugins: ["react-native-short-style/babel-style-transformer"]'}
                                </Text>
                                <Text css="subtitle mat-20">Runtime style injection</Text>
                                <Text css="fos-sm mat-5">
                                    For generated or one-off rules, use ThemeContext.injectStyle from inside ThemeContainer. Prefer a stable NestedStyleSheet for styles shared by the app.
                                </Text>
                                <Text css="fos-xs co-gray mat-10">
                                    The css prop overrides NestedStyleSheet rules; the React Native style prop overrides both. Platform and !important modifiers can further control a rule.
                                </Text>
                            </ScrollView>
                        ) : showCssGuide ? (
                            <ScrollView css="fl-1">
                                <Text css="fos-xs fow-bold co-blue">GETTING STARTED</Text>
                                <Text css="title mat-8">CSS shortcuts</Text>
                                <Text css="fos-sm co-gray mat-5">
                                    React Native styles often become many JavaScript objects scattered across a component tree. Short Style lets you write compact CSS-like utility tokens directly on components, and also define selector rules for nested components.
                                </Text>
                                <Text css="subtitle mat-15">Try a live shortcut</Text>
                                <Text css="fos-sm mat-5">
                                    Toggle the sample. The css string changes, and the preview updates without changing the component.
                                </Text>
                                <View css={cssVariant ? "fld-row ali-center juc-space-between wi-100% pa-20 bac-purple bor-8" : "fld-row ali-center juc-space-between wi-100% pa-12 bac-blue bor-8"}>
                                    <Text css="co-white fow-bold fos-lg">Styled with utility tokens</Text>
                                    <Text css="co-white">The same component, a different css string.</Text>
                                </View>
                                <Button
                                    text={cssVariant ? "Show the blue style" : "Show the purple style"}
                                    onPress={() => {
                                        setCssVariant(!cssVariant);
                                        setResult(`CSS shortcut style changed to ${cssVariant ? "blue" : "purple"}.`);
                                    }}
                                />
                                <Text css="fos-xs fow-bold mat-10">Example</Text>
                                <Text selectable css="fos-xs .code">
                                    {'<View css="fld-row ali-center juc-space-between wi-100% pa-12 bac-blue bor-8">\n  <Text css="co-white fow-bold fos-lg">Styled with utility tokens</Text>\n</View>'}
                                </Text>
                                <Text css="subtitle mat-15">What the tokens mean</Text>
                                {[
                                    ["fld-row", "flexDirection: row"],
                                    ["ali-center", "alignItems: center"],
                                    ["juc-space-between", "justifyContent: space-between"],
                                    ["wi-100%", "width: 100%"],
                                    ["pa-12", "padding: 12"],
                                    ["bac-blue", "backgroundColor: blue"],
                                    ["bor-8", "borderRadius: 8"],
                                    ["co-white", "color: white"],
                                    ["fow-bold", "fontWeight: bold"],
                                    ["fos-lg", "font size from the active theme"],
                                ].map(([token, meaning]) => (
                                    <View key={token} css="fld-row mat-5">
                                        <Text css="fos-xs fow-bold wi-150">{token}</Text>
                                        <Text css="fos-xs co-gray">{meaning}</Text>
                                    </View>
                                ))}
                                <Text css="subtitle mat-15">Reusable selector rules</Text>
                                <Text css="fos-sm mat-5">
                                    Define reusable class rules with keys that do not start with a dot, then use a dot-prefixed token in css. Selector keys can target nested components carrying that class.
                                </Text>
                                <Text selectable css="fos-xs .code">
                                    {'NestedStyleSheet.create({\n  profileCard: "pa-16 bor-8",\n  "profileCard > Text:first-child": "co-blue fow-bold",\n});\n\n<View css=".profileCard">...</View>'}
                                </Text>
                                <Text css="fos-sm mat-10">
                                    Add the result to ThemeContainer.defaultTheme (or inject it at runtime with ThemeContext.injectStyle). The `.profileCard` token marks the View with that class; the nested selector then styles its first Text child. Reuse classes across components to keep shared styling centralized.
                                </Text>
                                <Text css="subtitle mat-15">Why use it?</Text>
                                <Text css="fos-sm mat-5">
                                    Short tokens make common layout and typography styles quick to scan; reusable selectors keep styling consistent across nested UI; theme and platform-specific rules can be changed centrally. Existing React Native props remain available.
                                </Text>
                                <Text css="fos-xs co-gray mat-10">
                                    Precedence: css overrides NestedStyleSheet rules, and the React Native style prop overrides both. Use -!important on a token when a single rule must win.
                                </Text>
                                <Text accessibilityLiveRegion="polite" css="fos-sm mat-10">{result}</Text>
                                <Button text="Open component pages" onPress={() => setActiveIndex(0)} />
                            </ScrollView>
                        ) : activeExample ? (
                            <ScrollView css="fl-1">
                                <Text css="title mat-10">{activeExample.name}</Text>
                                <Text css="fos-sm co-gray mat-5">{activeExample.description}</Text>
                                <Text css="subtitle mat-15">Interactive test</Text>
                                <Text css="fos-sm mat-5">{activeExample.test}</Text>
                                <NativeView style={{ width: "100%", marginTop: 10, padding: 10, backgroundColor: "white", borderRadius: 5 }}>
                                    {activeExample.render(state)}
                                </NativeView>
                                <Text css="subtitle mat-15">Props</Text>
                                {activeProps ? activeProps.map(prop => (
                                    <View key={prop.name} css="mat-8">
                                        <Text css="fos-sm fow-bold">{prop.name}</Text>
                                        <Text css="fos-xs co-gray">{prop.description}</Text>
                                    </View>
                                )) : <Text css="fos-sm mat-5">No props are documented for this component.</Text>}
                                {nativeComponentNames.includes(activeExample.name) ? (
                                    <Text css="fos-xs co-gray mat-8">
                                        This styled wrapper also accepts the remaining props of its underlying React Native component.
                                    </Text>
                                ) : null}
                                <Text css="subtitle mat-15">Result</Text>
                                <Text accessibilityLiveRegion="polite" css="fos-sm mat-5">{result}</Text>
                                <View css="fld-row juc-space-between mat-15">
                                    <Button
                                        text="Previous"
                                        disabled={currentIndex === 0}
                                        onPress={() => {
                                            setActiveIndex(Math.max(0, currentIndex - 1));
                                            setResult("Try the example to see its result here.");
                                        }}
                                    />
                                    <Text>{currentIndex + 1} / {examples.length}</Text>
                                    <Button
                                        text="Next"
                                        disabled={currentIndex === examples.length - 1}
                                        onPress={() => {
                                            setActiveIndex(Math.min(examples.length - 1, currentIndex + 1));
                                            setResult("Try the example to see its result here.");
                                        }}
                                    />
                                </View>
                            </ScrollView>
                        ) : (
                            <ScrollView css="fl-1">
                                <Text css="fos-xs fow-bold co-blue">REFERENCE</Text>
                                <Text css="title mat-8">Component library</Text>
                                <Text css="fos-sm co-gray mat-8">
                                    Choose a component from the side navigation to read its description, explore its props, and try its interactive example.
                                </Text>
                            </ScrollView>
                        )}
                    </View>
                ) : null}
            </NativeView>
        </NativeView>
    );
};
