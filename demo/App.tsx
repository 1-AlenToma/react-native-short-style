import { StatusBar } from 'expo-status-bar';
import {
  ThemeContainer,
  Text,
  View,
  Button,
  Icon,
  TabBar,
  TabView,
  Fab,
  Collabse,
  Loader,
  ToolTip,
  getSystemTheme,
  CreateView,
  NiceTextInput
} from 'react-native-short-style';
import buildState from "react-smart-state";
import GlobalStyles from './components/GlobalStyles';
import { Block, BlockContainer, ButtonGroupView, ComponentCatalog, InputForm, ModalView, MovingBall, ProgressView, ScrollMenuView } from './components';
import { newId } from 'react-native-short-style';
import * as icons from "@expo/vector-icons";


const userDefined = {
  textStyle: "co-yellow pa-5 !important",
  "texto, texto Text>Text:eq-of-type(0)": "bac-green co-red textStyle-!important",
  "virtualItemSelector:not(>:has(selectedValue)):nth(even) *": x => x.baC("black").co("white").foW("bold").importantAll(),
  code:"mat-8 pa-14 bor-8, bac-#f3f4f6 fow-500"
}

const addedIcons = {};
const themes = getSystemTheme("Tailwind");

export default function App() {
  const state = buildState({
    id: newId(),
    selectedTheme: 0,
    loading: false
  }).build();



  const debug = false;


  if (state.loading)
    return null;


  return (
    <>
      <ThemeContainer
        selectedIndex={state.selectedTheme}
        themes={themes}
        icons={(props) => {
          if (!icons[props.type]) {
            console.error("Icon", props.type, "notFound")
            throw "Icon not found"
          }
          const TypeIcon = icons[props.type];
          TypeIcon.displayName = TypeIcon.displayName ?? props.type;
          // CreateView is important so it could handle css, ifTrue and other lib props etc if you ever want to use it 
          const ICON = addedIcons[props.type] ? addedIcons[props.type] : (addedIcons[props.type] = CreateView(TypeIcon, "Icon"));
          return <ICON {...props} />
        }}
        defaultTheme={{ ...GlobalStyles, ...userDefined }}>
        {debug ? (<View css={x => x.join("texto-!important wi-100%").co(".co-blue900").importantAll()}>
          <Text>hej jkhkjhasd <Text>test</Text></Text>
        </View>) : (
          <TabBar
            lazyLoading={true}
            useReanimated={true}
            contentStyle={{
              maxHeight: "100%",
            }} css="wi-100% fl-1" position='Bottom'
            header={{
              selectedIconStyle: "color:red",
              style: x => x.baC("#ffffff"),
              textStyle: x => x.co("#000").paL(5).maW("85%"),
              menuItemStyle: "fld-row",
              overlayStyle: {
                content: x => x.baC("#8a88ee").op(.4)
              }
            }}>
            <TabView ifTrue={debug} title='Home' icon={{ type: "MaterialCommunityIcons", name: "home", size: 20, css: "co:#000" }}>
              <Text>Home</Text>
            </TabView>
            <TabView title="Components" icon={{ type: "MaterialCommunityIcons", name: "view-grid", size: 20, css: "co:#000" }}>
              <ComponentCatalog />
            </TabView>
            <TabView title='Themes' icon={{ type: "MaterialCommunityIcons", name: "home", size: 20, css: "co:#000" }}>
              <Fab follow="Window" style={{ bottom: 50 }} position="RightBottom"
                prefixContainerStyle={x => x.baC("rgb(0, 123, 255)")} blureScreen={true} prefix={<Icon type="AntDesign" size={30} css={x => x.co(".co-light")} name='plus' />}>
                <Button text='btn 1'></Button>
                <Button text='btn 1'></Button>
              </Fab>
              <BlockContainer>
                <Block title="Theme Example">
                  <Button icon={<Icon type="Entypo" name="add-user" color="red" />} disabled={false} onPress={() => state.selectedTheme = state.selectedTheme == 0 ? 1 : 0} text="Toggle Theme" />
                </Block>
                <ProgressView />
                <InputForm />
              </BlockContainer>

              <BlockContainer>
                <Block title="NiceText">

                  <NiceTextInput />
                </Block>
                <Block style={{ width: 300 }} title='ToolTip'>
                  <ToolTip blurBackground={true} text={`Lorem ipsum'
               dolor sit amet consectetur adipisicing elit. Minus nobis corporis ut, ex sed aperiam. Debitis, facere! Animi quis 
                laudantium, odio nulla recusandae labore pariatur in, vitae corporis delectus repellendus.`}>
                    <Text>Press Here</Text>
                  </ToolTip>
                </Block>

              </BlockContainer>
              <BlockContainer>
                <ButtonGroupView />
                <Block style={{ width: 300 }} title='Collabse'>
                  <Collabse icon={<Icon type="AntDesign" name='book' size={20} />} text={"header test"}>
                    <Text>Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus nobis
                      corporis ut, ex sed aperiam. Debitis, facere! Animi quis laudantium, odio
                      nulla recusandae labore pariatur in, vitae corporis delectus repellendus.</Text>
                  </Collabse>
                </Block>

                <Block style={{ width: 300 }} title='Loader'>
                  <Loader loading={true} text="Loading...">
                    <Collabse defaultActive={true} icon={<Icon type="AntDesign" name='book' size={20} />} text={"header test"}>
                      <Text>Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus nobis
                        corporis ut, ex sed aperiam. Debitis, facere! Animi quis laudantium, odio
                        nulla recusandae labore pariatur in, vitae corporis delectus repellendus.</Text>
                    </Collabse>
                  </Loader>
                </Block>


              </BlockContainer>
            </TabView>
            <TabView title='Modal & Alert' icon={{ type: "Entypo", name: "popup", size: 20, css: "co:#000" }}>
              <ModalView />

            </TabView>
            <TabView disableScrolling={true} title="Moving Ball" icon={{ type: "MaterialCommunityIcons", name: "gamepad-circle", size: 20, css: "co:#000" }}>
              <MovingBall />
            </TabView>
            <TabView disableScrolling={true} title="ScrollMenu" icon={{ type: "MaterialCommunityIcons", name: "mouse-scroll-wheel", size: 20, css: "co:#000" }}>
              <ScrollMenuView />
            </TabView>
          </TabBar>
        )}
      </ThemeContainer>
      <StatusBar style="auto" />
    </>
  );
}

