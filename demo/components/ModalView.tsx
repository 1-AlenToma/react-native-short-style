import StateBuilder from "react-smart-state";
import { ActionSheet, AlertDialog, Button, Modal, ScrollView, Text, TouchableOpacity, useLocalMemo, View } from "react-native-short-style";
import { Block } from "./Block";
import { BlockContainer } from "./BlockContainer";
import { Platform } from "react-native";




export const ModalView = () => {
    const state = StateBuilder({
        modal1: false,
        modal2: false,
        actionSheet: {
            position: undefined,
            visible: false,
            childVis: false
        }
    }).build();
    const { locMem } = useLocalMemo();

    const Alert = locMem(() => {
        AlertDialog.alert({ message: "This a test Text for alert dialog", title: "Success", css: x => x.wi(Platform.OS == "web" ? "30%" : "80%") });
    })

    const Toast = locMem((type: any) => {
        AlertDialog.toast({
            message: "Loaders are enabled by default. Use `loader`, `loaderBg` to change the default behavior",
            title: type,
            position: "Top",
            loader: true,
            type: type
        });
    });


    const Confirm = locMem(async () => {
        let answer = await AlertDialog.confirm({
            message: "Deleting the post will remove it permanently and cannot be undone. Please confirm if you want to proceed.",
            title: "Are you sure you want to delete this post?",
            yesText: "Delete"
        });

        alert(answer)
    })

    let info = `wi:${Platform.OS == "web" ? "30%" : "80%"}`

    return (
        <BlockContainer>
            <Block title="Modal Example">
                <Button onPress={locMem(() => state.modal1 = true)} text="Show Modal" />
                <Modal header="This is modal 1" animationStyle="Opacity" isVisible={state.modal1} addCloser={true} onHide={locMem(() => state.modal1 = false)}>
                    <Button onPress={locMem(() => state.modal2 = true)} text="Show Modal 2" />
                </Modal>
                <Modal css={info} addCloser={true} isVisible={state.modal2} onHide={locMem(() => state.modal2 = false)}>
                    <Text css={locMem(x => x.foS(12).co("red"))}>this is modal 2</Text>
                </Modal>
            </Block>

            <Block title="ActionSheet">
                <Button onPress={locMem(() => {
                    state.actionSheet.position = "Bottom";
                    state.actionSheet.visible = true
                })} text="ActionSheet Bottom" />

                <Button onPress={locMem(() => {
                    state.actionSheet.position = "Top";
                    state.actionSheet.visible = true
                })} text="ActionSheet Top" />

                <Button onPress={locMem(() => {
                    state.actionSheet.position = "Left";
                    state.actionSheet.visible = true
                })} text="ActionSheet Left" />

                <Button onPress={locMem(() => {
                    state.actionSheet.position = "Right";
                    state.actionSheet.visible = true
                })} text="ActionSheet Right" />
                <Modal css="he-80% wi-80% dialogtest" isVisible={state.actionSheet.childVis} onHide={locMem(() => state.actionSheet.childVis = false)}>
                    <Text>this is a test</Text>
                </Modal>
                <ActionSheet dragHandler="All" position={state.actionSheet.position}
                    size={Platform.OS == "web" ? "content" : "50%"}
                    isVisible={state.actionSheet.visible}
                    onHide={locMem(() => state.actionSheet.visible = false)}>
                    <View css="fl-1 miw-200 wi-100%" ifTrue={() => state.actionSheet.visible}>
                        <ScrollView style={locMem({ maxHeight: "100%", minWidth: "100%" })}>
                            {
                                locMem(["Play", "Share", "Delete", "Favorit", "Cancel"].map(x => (
                                    <TouchableOpacity onPress={async () => {
                                        if (await AlertDialog.confirm("Close ActionSheet"))
                                            state.actionSheet.visible = false;
                                        else state.actionSheet.childVis = true;
                                    }} css="actionButton ma-0" key={x} >
                                        <Text>{x}</Text>
                                    </TouchableOpacity>
                                )))
                            }
                        </ScrollView>
                    </View>
                </ActionSheet>
            </Block>

            <Block title="AlertDiaLog">
                <Button onPress={Alert} text="Show alert" />
            </Block>
            <Block title="ConfirmDialog">
                <Button onPress={Confirm} text="Show confirm" />
            </Block>
            <Block title="ToastDialog">
                <Button onPress={() => Toast("Error")} text="Show Toast Error" />
                <Button onPress={() => Toast("Warning")} text="Show Toast Warning" />
                <Button onPress={() => Toast("Success")} text="Show Toast Success" />
                <Button onPress={() => Toast("Info")} text="Show Toast Info" />
            </Block>

        </BlockContainer>
    )
}