import * as React from "react";
import { useWindowDimensions, View as NativeView } from "react-native";
import {
    Button,
    IExtraThemeContext,
    ScrollView,
    Text,
    TextInput,
    ThemeContext,
    View,
} from "react-native-short-style";

const playgroundPresets: Record<string, Record<string, string>> = {
    Ocean: {
        playgroundCard: "pa-20 bor-12 bac-white",
        "playgroundCard > Text:first-child": "fos-lg fow-bold co-blue",
        "playgroundCard > Text:last-child": "co-gray",
    },
    Violet: {
        playgroundCard: "pa-20 bor-12 bac-purple",
        "playgroundCard > Text:first-child": "fos-lg fow-bold co-white",
        "playgroundCard > Text:last-child": "co-white",
    },
    Compact: {
        playgroundCard: "pa-10 bor-6 bac-blue",
        "playgroundCard > Text:first-child": "fos-sm fow-bold co-white",
        "playgroundCard > Text:last-child": "fos-xs co-white",
    },
};

const initialPreset = "Ocean";
const formatPreset = (name: string) => JSON.stringify(playgroundPresets[name], null, 2);

export const PlayGround = () => {
    const { injectStyle } = React.useContext(ThemeContext as unknown as React.Context<IExtraThemeContext>);
    const { width } = useWindowDimensions();
    const isWide = width >= 850;
    const [code, setCode] = React.useState(() => formatPreset(initialPreset));
    const [activePreset, setActivePreset] = React.useState(initialPreset);
    const [error, setError] = React.useState<string>();
    const [pressCount, setPressCount] = React.useState(0);

    React.useEffect(() => {
        try {
            const styles: unknown = JSON.parse(code);
            if (!styles || typeof styles !== "object" || Array.isArray(styles))
                throw new Error("Enter a JSON object that maps selectors to styles.");

            injectStyle(styles);
            setError(undefined);
        } catch (caught) {
            setError(caught instanceof Error ? caught.message : String(caught));
        }
    }, [code]);

    const selectPreset = (name: string) => {
        setActivePreset(name);
        setCode(formatPreset(name));
    };

    return (
        <ScrollView css="fl-1">
            <View css="pa-10">
                <Text css="fos-xs fow-bold co-blue">INTERACTIVE TOOL</Text>
                <Text css="title mat-8">CSS playground</Text>
                <Text css="fos-sm co-gray mat-8">
                    Edit the style map or choose a preset. Valid JSON is injected into the active theme and updates the preview immediately.
                </Text>
                <Text css="fos-xs co-gray mat-5">
                    Class keys omit the dot; apply the class in the preview with a dot-prefixed css token.
                </Text>

                <NativeView style={{ flexDirection: "row", flexWrap: "wrap", marginTop: 16 }}>
                    {Object.keys(playgroundPresets).map(name => (
                        <Button
                            key={name}
                            text={name}
                            onPress={() => selectPreset(name)}
                            css={`mar-4 ${activePreset === name ? "bac-blue" : "bac-gray"}`}
                        />
                    ))}
                </NativeView>

                <NativeView style={{ flexDirection: isWide ? "row" : "column", marginTop: 8 }}>
                    <NativeView style={{
                        flex: 1,
                        minWidth: 0,
                        padding: 16,
                        borderRadius: 12,
                        backgroundColor: "#111827",
                        marginRight: isWide ? 12 : 0,
                        marginBottom: isWide ? 0 : 12,
                    }}>
                        <View css="fld-row juc-space-between ali-center mab-8">
                            <Text css="fos-sm fow-bold co-white">Style map</Text>
                            <Text css="fos-xs co-gray">JSON</Text>
                        </View>
                        <TextInput
                            value={code}
                            onChangeText={value => {
                                setCode(value);
                                setActivePreset("Custom");
                            }}
                            multiline
                            autoCapitalize="none"
                            autoCorrect={false}
                            spellCheck={false}
                            css="pa-12 bor-8"
                            style={{
                                minHeight: isWide ? 380 : 260,
                                color: "#e5e7eb",
                                backgroundColor: "#1f2937",
                                fontFamily: "monospace",
                                fontSize: 13,
                                textAlignVertical: "top",
                            }}
                        />
                        <Text css={`fos-xs mat-8 ${error ? "co-red" : "co-green"}`}>
                            {error ? `Preview unchanged: ${error}` : "Valid JSON - changes applied live."}
                        </Text>
                    </NativeView>

                    <NativeView style={{
                        flex: 1,
                        minWidth: 0,
                        padding: 16,
                        borderRadius: 12,
                        backgroundColor: "#f1f5f9",
                    }}>
                        <View css="fld-row juc-space-between ali-center mab-15">
                            <Text css="fos-sm fow-bold">Live preview</Text>
                            <Text css="fos-xs co-green fow-bold">LIVE</Text>
                        </View>
                        <View css=".playgroundCard">
                            <Text>Nested styles, updated live.</Text>
                            <Text>
                                The first line is styled by a selector. Change the JSON to see the class and nested rule update.
                            </Text>
                        </View>
                        <Button
                            text="Test preview button"
                            onPress={() => setPressCount(count => count + 1)}
                            css="mat-12"
                        />
                        <Text css="fos-xs co-gray mat-8">
                            Preview button pressed {pressCount} time{pressCount === 1 ? "" : "s"}.
                        </Text>
                        <Text css="fos-xs co-gray mat-12">
                            Applied class: .playgroundCard
                        </Text>
                    </NativeView>
                </NativeView>
            </View>
        </ScrollView>
    );
};
