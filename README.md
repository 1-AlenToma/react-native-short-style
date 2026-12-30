# `react-native-short-style`
`react-native-short-style` It is designed to use CSS selectors to style your components as you do with css web like in native.

With this css you wont need to devide your style across components, and style each component, child etc.

So like CSS you could have selectors like container > Button Text[children*='submit']:"width-100 he-20 di-flex" etc.

## Installation

```node
npm install react-native-svg react-native-short-style

```

## Babel.config
`react-native-short-style` parse all `NestedStyleSheet`, `CSSStyleSheet` , `css` at build time. 
that is why you will need to add `react-native-short-style/babel-style-transformer` plugins to your `build.config.js`
here below is an example with expo.
note: this is only applicable for version > `1.3.3`

from ver:1.4.1 `ifTrue prop` will be transformed to. so the component will not render until `ifTrue` is not `false` `if present`.

```tsx
<Text ifTrue={isVisible}>here</Text>
// will be transformed to 
{isVisible ? <Text>here</Text>: null}
```

## Mem
`react-native-short-style` has its way to memorize value, and unlike `react` the components do not need to be mounted.

```ts
import {} from "react-native-short-style";

   const { locMem, locMemo } = useLocalMemo();

   return (<Button onPress={locMem(()=> {}, ...deps)} />)

```
`locMem` will be transformed later on to 
`locMem("randomId",()=> ..)`
This could be used insetad of `useCallback and useMemo`. for react `useCallback and useMemo` require the function to always be called, `locMem` generate random key by (`build.config.js`), so it will be bound by key instead.
Note: only `locMem` and `locMemo` is used that way.
be sure to not use those name on any other objects or functions.

#### Babel.config

```js
const path = require("path");

module.exports = function (api) {
  api.cache(true);

  return {
    presets: [
      "babel-preset-expo"
    ],
    plugins: [
      "react-native-short-style/babel-style-transformer"
    ],
  };
};


```
## strictMode

Note: `react-native-short-style` dose not work well with strictMode so remove React.StrictMode if you have it.

App using react-native-short-style
[Novelo](https://github.com/1-AlenToma/Novelo)

Working Web Demo
[react-native-short-style](https://1-alentoma.github.io/react-native-short-style/)

Additinally you could also simplify your styles like instead of background, simple do `bac-red .box fl-1 op:0.5` and so on, box is a class that exist in your stylesheet.

If you see below, you also have predefines components like Modal, ActionSheet, Tabs and AlertDialog etc that you could use. See demo for more info

here is a simple code that shows how it works.

And now simple use your components in addition to all the View props, you can also use css.

## `!important`
for overriding a css value, it have to be followed by `-!important` eg wi-100%-!important. for overriding the whole css style use `!important` instead eg wi-100 he-200 !important now both width and height will be overriden.

The overriden rules are as follow. css prop override NestedStyleSheet, and style override both css and NestedStyleSheet.

Note: Do not use dynamic style in css to much, eg a moving ball as its value changes to much and the lib caches all css values. The cache have max size and it will reset when the size reaches, so no need to be worry even if you dynamic css

```ts 

## `Platform.OS`
like `!important` you could also specify `Platform` eg `he-100-!web he-50-!android` or use a global syntax like `he-100 !web` this will only applied to `Web`

/// the current code is used for View
 const View = CreateView<Native.View, ViewProps>(Native.View);
here is a predifined Components you could use, like ActionSheet, Modal etc.
 import {
  CreateView,
  ThemeContext,
  ScrollView,
  ThemeContainer,
  Text,
  View,
  Button,
  Icon,
  NestedStyleSheet,
  CSSStyleSheet,
  Modal,
  ActionSheet,
  TouchableOpacity,
  AlertDialog,
  CheckBox,
  CheckBoxList,
  TabBar,
  TabView,
  ProgressBar,
  Fab,
  Slider,
  Collabse,
  DropdownList,
  Loader,
  Portal,
  ButtonGroup,
  ToolTip,
  FormItem,
  TextInput,
  getSystemTheme

} from 'react-native-short-style';

```
# Simple test

```ts

const userDefined =NestedStyleSheet.create({
  textStyle: "co-yellow pa-5 !important",
  "texto, texto Text>Text:eq-of-type(0)": "bac-green co-red .textStyle-!important",
   "virtualItemSelector:not(>:has(selectedValue)):nth(even) *": x => x.baC("black").co("white").foW("bold").importantAll(),
   TouchableOpacity: "bac-transparent"
});

// here you could use already defined themes.
// there is bootstrap and Tailwind.
  const themes = getSystemTheme("Tailwind");

  // All your components have to be contained within ThemeContainer
  <ThemeContainer
    selectedIndex={state.selectedTheme} 
    themes={themes}
    defaultTheme={{...GlobalStyles, ...userDefined}}>

  <View css="texto-!important he-300">
        <Text>hej jkhkjhasd <Text>test</Text></Text>
      </View>
  </ThemeContainer>
```
## Icons

`react-native-short-style` use `lucide-react-native` by default
read about [lucide-react-native here](https://lucide.dev/icons/)
```tsx
import { Icon } from "./Icon";
import { ArrowDown } from "lucide-react-native"

<Icon name={ArrowDown} size={20} />

```
You can still override the default Icon and use your own by overriding `ThemeContainer.icons`.

```tsx
  import { Icon } from "./Icon";
  import { ArrowDown } from "lucide-react-native";
  import * as icons from "@expo/vector-icons";
  import {
  ThemeContainer,
  CreateView
} from 'react-native-short-style';
    const addedIcons = {};
  <ThemeContainer icons={(props) => {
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
    selectedIndex={state.selectedTheme} 
    themes={themes}
    defaultTheme={{...GlobalStyles, ...userDefined}}>
       <Icon type="AntDesign" css={x => x.co(".co-light")} name="check" size={24} />
    </ThemeContainer>

```
## ThemeMatrix

For to know how to use the themes for the above code, Visit [ThemeMatrix](https://github.com/1-AlenToma/react-native-short-style/blob/main/docs/themeMatrix.md)

Note: some components is using settings for @expo/vector-icons 15 like FormGroup info icons, so if used below the current version then assign your own icons for ex infoIcon props

