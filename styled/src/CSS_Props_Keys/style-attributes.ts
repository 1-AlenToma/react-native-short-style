// ============================================================================
// Universal React Native + Web CSS Style Attributes & Type Definitions
// ============================================================================

// 1. Reusable Primitive & Complex Helper Types
export type ColorValue = string;
export type DimensionValue = number | `${number}%` | 'auto' | (string & {});
export type GlobalCssKeyword = 'inherit' | 'initial' | 'revert' | 'revert-layer' | 'unset';
export type BorderStyleValue = 'none' | 'hidden' | 'dotted' | 'dashed' | 'solid' | 'double' | 'groove' | 'ridge' | 'inset' | 'outset';
export type OverflowValue = 'visible' | 'hidden' | 'clip' | 'scroll' | 'auto';

export type FontVariant =
  | 'small-caps'
  | 'oldstyle-nums'
  | 'lining-nums'
  | 'tabular-nums'
  | 'proportional-nums'
  | (string & {});

export type TransformItem =
  | { perspective: number }
  | { rotate: string }
  | { rotateX: string }
  | { rotateY: string }
  | { rotateZ: string }
  | { scale: number }
  | { scaleX: number }
  | { scaleY: number }
  | { translateX: number }
  | { translateY: number }
  | { skewX: string }
  | { skewY: string }
  | { matrix: number[] };

export type BoxShadowValue = {
  offsetX: number;
  offsetY: number;
  blurRadius?: number;
  spreadDistance?: number;
  color?: ColorValue;
  inset?: boolean;
};

export type FilterFunction =
  | { blur: number }
  | { brightness: number }
  | { contrast: number }
  | { dropShadow: { offsetX: number; offsetY: number; standardDeviation?: number; color?: ColorValue } | string }
  | { grayscale: number }
  | { hueRotate: number | string }
  | { invert: number }
  | { opacity: number }
  | { saturate: number }
  | { sepia: number };

// 2. Complete Universal Style Attributes Interface (React Native + Web CSS)
export interface StyleAttributesMap {
  // --- Layout, Box Model & Positioning ---
  aspectRatio: number | string;
  bottom: DimensionValue;
  boxSizing: 'border-box' | 'content-box' | GlobalCssKeyword;
  clear: 'none' | 'left' | 'right' | 'both' | 'inline-start' | 'inline-end' | GlobalCssKeyword;
  contain: 'none' | 'strict' | 'content' | 'size' | 'inline-size' | 'layout' | 'style' | 'paint' | (string & {});
  containIntrinsicBlockSize: DimensionValue;
  containIntrinsicHeight: DimensionValue;
  containIntrinsicInlineSize: DimensionValue;
  containIntrinsicSize: DimensionValue;
  containIntrinsicWidth: DimensionValue;
  container: string;
  containerName: string;
  containerType: 'normal' | 'size' | 'inline-size' | GlobalCssKeyword;
  contentVisibility: 'visible' | 'auto' | 'hidden' | GlobalCssKeyword;
  direction: 'inherit' | 'ltr' | 'rtl' | GlobalCssKeyword;
  display:
  | 'none'
  | 'flex'
  | 'contents'
  | 'block'
  | 'inline'
  | 'inline-block'
  | 'inline-flex'
  | 'grid'
  | 'inline-grid'
  | 'table'
  | 'table-row'
  | 'table-cell'
  | 'flow-root'
  | 'list-item'
  | (string & {});
  end: DimensionValue;
  float: 'none' | 'left' | 'right' | 'inline-start' | 'inline-end' | GlobalCssKeyword;
  height: DimensionValue;
  inset: DimensionValue;
  insetBlock: DimensionValue;
  insetBlockEnd: DimensionValue;
  insetBlockStart: DimensionValue;
  insetInline: DimensionValue;
  insetInlineEnd: DimensionValue;
  insetInlineStart: DimensionValue;
  isolation: 'auto' | 'isolate' | GlobalCssKeyword;
  left: DimensionValue;
  margin: DimensionValue;
  marginBlock: DimensionValue;
  marginBlockEnd: DimensionValue;
  marginBlockStart: DimensionValue;
  marginBottom: DimensionValue;
  marginEnd: DimensionValue;
  marginHorizontal: DimensionValue;
  marginInline: DimensionValue;
  marginInlineEnd: DimensionValue;
  marginInlineStart: DimensionValue;
  marginLeft: DimensionValue;
  marginRight: DimensionValue;
  marginStart: DimensionValue;
  marginTop: DimensionValue;
  marginVertical: DimensionValue;
  maxBlockSize: DimensionValue;
  maxHeight: DimensionValue;
  maxInlineSize: DimensionValue;
  maxWidth: DimensionValue;
  minBlockSize: DimensionValue;
  minHeight: DimensionValue;
  minInlineSize: DimensionValue;
  minWidth: DimensionValue;
  overflow: OverflowValue | (string & {});
  overflowAnchor: 'auto' | 'none' | GlobalCssKeyword;
  overflowBlock: OverflowValue;
  overflowClipMargin: DimensionValue;
  overflowInline: OverflowValue;
  overflowWrap: 'normal' | 'break-word' | 'anywhere' | GlobalCssKeyword;
  overflowX: OverflowValue;
  overflowY: OverflowValue;
  overscrollBehavior: 'auto' | 'contain' | 'none' | (string & {});
  overscrollBehaviorBlock: 'auto' | 'contain' | 'none' | GlobalCssKeyword;
  overscrollBehaviorInline: 'auto' | 'contain' | 'none' | GlobalCssKeyword;
  overscrollBehaviorX: 'auto' | 'contain' | 'none' | GlobalCssKeyword;
  overscrollBehaviorY: 'auto' | 'contain' | 'none' | GlobalCssKeyword;
  padding: DimensionValue;
  paddingBlock: DimensionValue;
  paddingBlockEnd: DimensionValue;
  paddingBlockStart: DimensionValue;
  paddingBottom: DimensionValue;
  paddingEnd: DimensionValue;
  paddingHorizontal: DimensionValue;
  paddingInline: DimensionValue;
  paddingInlineEnd: DimensionValue;
  paddingInlineStart: DimensionValue;
  paddingLeft: DimensionValue;
  paddingRight: DimensionValue;
  paddingStart: DimensionValue;
  paddingTop: DimensionValue;
  paddingVertical: DimensionValue;
  position: 'absolute' | 'relative' | 'static' | 'fixed' | 'sticky' | GlobalCssKeyword;
  right: DimensionValue;
  start: DimensionValue;
  top: DimensionValue;
  visibility: 'visible' | 'hidden' | 'collapse' | GlobalCssKeyword;
  width: DimensionValue;
  zIndex: number | 'auto' | GlobalCssKeyword;

  // --- Flexbox & Grid ---
  alignContent:
  | 'flex-start'
  | 'flex-end'
  | 'center'
  | 'stretch'
  | 'space-between'
  | 'space-around'
  | 'space-evenly'
  | 'start'
  | 'end'
  | 'normal'
  | 'baseline'
  | (string & {});
  alignItems:
  | 'flex-start'
  | 'flex-end'
  | 'center'
  | 'stretch'
  | 'baseline'
  | 'start'
  | 'end'
  | 'self-start'
  | 'self-end'
  | 'normal'
  | (string & {});
  alignSelf:
  | 'auto'
  | 'flex-start'
  | 'flex-end'
  | 'center'
  | 'stretch'
  | 'baseline'
  | 'start'
  | 'end'
  | 'self-start'
  | 'self-end'
  | 'normal'
  | (string & {});
  columnGap: DimensionValue;
  flex: number | string;
  flexBasis: DimensionValue;
  flexDirection: 'row' | 'column' | 'row-reverse' | 'column-reverse' | GlobalCssKeyword;
  flexFlow: string;
  flexGrow: number | GlobalCssKeyword;
  flexShrink: number | GlobalCssKeyword;
  flexWrap: 'wrap' | 'nowrap' | 'wrap-reverse' | GlobalCssKeyword;
  gap: DimensionValue;
  grid: string;
  gridArea: string;
  gridAutoColumns: string;
  gridAutoFlow: 'row' | 'column' | 'dense' | 'row dense' | 'column dense' | GlobalCssKeyword;
  gridAutoRows: string;
  gridColumn: string;
  gridColumnEnd: number | string;
  gridColumnStart: number | string;
  gridRow: string;
  gridRowEnd: number | string;
  gridRowStart: number | string;
  gridTemplate: string;
  gridTemplateAreas: string;
  gridTemplateColumns: string;
  gridTemplateRows: string;
  justifyContent:
  | 'flex-start'
  | 'flex-end'
  | 'center'
  | 'space-between'
  | 'space-around'
  | 'space-evenly'
  | 'start'
  | 'end'
  | 'left'
  | 'right'
  | 'normal'
  | 'stretch'
  | (string & {});
  justifyItems: 'auto' | 'normal' | 'stretch' | 'center' | 'start' | 'end' | 'flex-start' | 'flex-end' | 'self-start' | 'self-end' | 'left' | 'right' | 'baseline' | (string & {});
  justifySelf: 'auto' | 'normal' | 'stretch' | 'center' | 'start' | 'end' | 'flex-start' | 'flex-end' | 'self-start' | 'self-end' | 'left' | 'right' | 'baseline' | (string & {});
  order: number | GlobalCssKeyword;
  placeContent: string;
  placeItems: string;
  placeSelf: string;
  rowGap: DimensionValue;

  // --- Borders, Outlines & Corners (All Physical + Logical Sides) ---
  border: string;
  borderBlock: string;
  borderBlockColor: ColorValue;
  borderBlockEnd: string;
  borderBlockEndColor: ColorValue;
  borderBlockEndStyle: BorderStyleValue;
  borderBlockEndWidth: DimensionValue;
  borderBlockStart: string;
  borderBlockStartColor: ColorValue;
  borderBlockStartStyle: BorderStyleValue;
  borderBlockStartWidth: DimensionValue;
  borderBlockStyle: BorderStyleValue;
  borderBlockWidth: DimensionValue;
  borderBottom: string;
  borderBottomColor: ColorValue;
  borderBottomEndRadius: DimensionValue;
  borderBottomLeftRadius: DimensionValue;
  borderBottomRightRadius: DimensionValue;
  borderBottomStartRadius: DimensionValue;
  borderBottomStyle: BorderStyleValue;
  borderBottomWidth: DimensionValue;
  borderCollapse: 'collapse' | 'separate' | GlobalCssKeyword;
  borderColor: ColorValue;
  borderCurve: 'circular' | 'continuous';
  borderEndColor: ColorValue;
  borderEndEndRadius: DimensionValue;
  borderEndStartRadius: DimensionValue;
  borderEndStyle: BorderStyleValue;
  borderEndWidth: DimensionValue;
  borderImage: string;
  borderImageOutset: DimensionValue;
  borderImageRepeat: 'stretch' | 'repeat' | 'round' | 'space' | (string & {});
  borderImageSlice: number | string;
  borderImageSource: string;
  borderImageWidth: DimensionValue;
  borderInline: string;
  borderInlineColor: ColorValue;
  borderInlineEnd: string;
  borderInlineEndColor: ColorValue;
  borderInlineEndStyle: BorderStyleValue;
  borderInlineEndWidth: DimensionValue;
  borderInlineStart: string;
  borderInlineStartColor: ColorValue;
  borderInlineStartStyle: BorderStyleValue;
  borderInlineStartWidth: DimensionValue;
  borderInlineStyle: BorderStyleValue;
  borderInlineWidth: DimensionValue;
  borderLeft: string;
  borderLeftColor: ColorValue;
  borderLeftStyle: BorderStyleValue;
  borderLeftWidth: DimensionValue;
  borderRadius: DimensionValue;
  borderRight: string;
  borderRightColor: ColorValue;
  borderRightStyle: BorderStyleValue;
  borderRightWidth: DimensionValue;
  borderSpacing: DimensionValue;
  borderStartColor: ColorValue;
  borderStartEndRadius: DimensionValue;
  borderStartStartRadius: DimensionValue;
  borderStartStyle: BorderStyleValue;
  borderStartWidth: DimensionValue;
  borderStyle: BorderStyleValue | (string & {});
  borderTop: string;
  borderTopColor: ColorValue;
  borderTopEndRadius: DimensionValue;
  borderTopLeftRadius: DimensionValue;
  borderTopRightRadius: DimensionValue;
  borderTopStartRadius: DimensionValue;
  borderTopStyle: BorderStyleValue;
  borderTopWidth: DimensionValue;
  borderWidth: DimensionValue;
  outline: string;
  outlineColor: ColorValue;
  outlineOffset: DimensionValue;
  outlineStyle: BorderStyleValue | 'auto';
  outlineWidth: DimensionValue;

  // --- Backgrounds, Appearance, Shadows & Visual Effects ---
  accentColor: ColorValue;
  appearance: 'none' | 'auto' | 'menulist-button' | 'textfield' | (string & {});
  backdropFilter: string;
  backfaceVisibility: 'visible' | 'hidden' | GlobalCssKeyword;
  background: string;
  backgroundAttachment: 'scroll' | 'fixed' | 'local' | (string & {});
  backgroundBlendMode: string;
  backgroundClip: 'border-box' | 'padding-box' | 'content-box' | 'text' | (string & {});
  backgroundColor: ColorValue;
  backgroundImage: string | object[];
  backgroundOrigin: 'border-box' | 'padding-box' | 'content-box' | (string & {});
  backgroundPosition: string;
  backgroundPositionX: DimensionValue;
  backgroundPositionY: DimensionValue;
  backgroundRepeat: 'repeat' | 'repeat-x' | 'repeat-y' | 'no-repeat' | 'space' | 'round' | (string & {});
  backgroundSize: 'cover' | 'contain' | 'auto' | (string & {});
  boxDecorationBreak: 'slice' | 'clone' | GlobalCssKeyword;
  boxShadow: string | BoxShadowValue[];
  caretColor: ColorValue;
  clipPath: string;
  colorScheme: 'normal' | 'light' | 'dark' | 'light dark' | (string & {});
  cursor:
  | 'auto'
  | 'default'
  | 'none'
  | 'context-menu'
  | 'help'
  | 'pointer'
  | 'progress'
  | 'wait'
  | 'cell'
  | 'crosshair'
  | 'text'
  | 'vertical-text'
  | 'alias'
  | 'copy'
  | 'move'
  | 'no-drop'
  | 'not-allowed'
  | 'grab'
  | 'grabbing'
  | 'all-scroll'
  | 'col-resize'
  | 'row-resize'
  | 'n-resize'
  | 'e-resize'
  | 's-resize'
  | 'w-resize'
  | 'ne-resize'
  | 'nw-resize'
  | 'se-resize'
  | 'sw-resize'
  | 'ew-resize'
  | 'ns-resize'
  | 'nesw-resize'
  | 'nwse-resize'
  | 'zoom-in'
  | 'zoom-out'
  | (string & {});
  elevation: number; // React Native Android
  filter: string | FilterFunction[];
  forcedColorAdjust: 'auto' | 'none' | GlobalCssKeyword;
  imageOrientation: 'from-image' | 'none' | (string & {});
  imageRendering: 'auto' | 'crisp-edges' | 'pixelated' | GlobalCssKeyword;
  mask: string;
  maskClip: string;
  maskComposite: 'add' | 'subtract' | 'intersect' | 'exclude' | (string & {});
  maskImage: string;
  maskMode: 'alpha' | 'luminance' | 'match-source' | (string & {});
  maskOrigin: string;
  maskPosition: string;
  maskRepeat: string;
  maskSize: string;
  maskType: 'luminance' | 'alpha' | GlobalCssKeyword;
  mixBlendMode:
  | 'normal'
  | 'multiply'
  | 'screen'
  | 'overlay'
  | 'darken'
  | 'lighten'
  | 'color-dodge'
  | 'color-burn'
  | 'hard-light'
  | 'soft-light'
  | 'difference'
  | 'exclusion'
  | 'hue'
  | 'saturation'
  | 'color'
  | 'luminosity'
  | 'plus-darker'
  | 'plus-lighter'
  | GlobalCssKeyword;
  objectFit: 'cover' | 'contain' | 'fill' | 'scale-down' | 'none' | GlobalCssKeyword;
  objectPosition: string;
  opacity: number | GlobalCssKeyword;
  overlayColor: ColorValue; // React Native Android Image
  pointerEvents:
  | 'box-none'
  | 'none'
  | 'box-only'
  | 'auto'
  | 'visiblePainted'
  | 'visibleFill'
  | 'visibleStroke'
  | 'visible'
  | 'painted'
  | 'fill'
  | 'stroke'
  | 'all'
  | GlobalCssKeyword;
  printColorAdjust: 'economy' | 'exact' | GlobalCssKeyword;
  resize: 'none' | 'both' | 'horizontal' | 'vertical' | 'block' | 'inline' | GlobalCssKeyword;
  resizeMode: 'cover' | 'contain' | 'stretch' | 'repeat' | 'center'; // React Native Image
  shadowColor: ColorValue; // React Native iOS
  shadowOffset: { width: number; height: number }; // React Native iOS
  shadowOpacity: number; // React Native iOS
  shadowRadius: number; // React Native iOS
  tintColor: ColorValue; // React Native Image
  touchAction: 'auto' | 'none' | 'pan-x' | 'pan-left' | 'pan-right' | 'pan-y' | 'pan-up' | 'pan-down' | 'pinch-zoom' | 'manipulation' | (string & {});
  userSelect: 'auto' | 'text' | 'none' | 'contain' | 'all' | GlobalCssKeyword;
  willChange: string;

  // --- Typography, Text & Lists ---
  color: ColorValue;
  font: string;
  fontFamily: string;
  fontFeatureSettings: string;
  fontKerning: 'auto' | 'normal' | 'none' | GlobalCssKeyword;
  fontLanguageOverride: string;
  fontOpticalSizing: 'auto' | 'none' | GlobalCssKeyword;
  fontPalette: 'normal' | 'light' | 'dark' | (string & {});
  fontSize: DimensionValue;
  fontSizeAdjust: number | 'none' | (string & {});
  fontStretch: string;
  fontStyle: 'normal' | 'italic' | 'oblique' | (string & {});
  fontSynthesis: string;
  fontSynthesisPosition: 'auto' | 'none' | GlobalCssKeyword;
  fontSynthesisSmallCaps: 'auto' | 'none' | GlobalCssKeyword;
  fontSynthesisStyle: 'auto' | 'none' | GlobalCssKeyword;
  fontSynthesisWeight: 'auto' | 'none' | GlobalCssKeyword;
  fontVariant: FontVariant[] | string;
  fontVariantAlternates: string;
  fontVariantCaps: 'normal' | 'small-caps' | 'all-small-caps' | 'petite-caps' | 'all-petite-caps' | 'unicase' | 'titling-caps' | GlobalCssKeyword;
  fontVariantEastAsian: string;
  fontVariantEmoji: 'normal' | 'text' | 'emoji' | 'unicode' | GlobalCssKeyword;
  fontVariantLigatures: string;
  fontVariantNumeric: string;
  fontVariantPosition: 'normal' | 'sub' | 'super' | GlobalCssKeyword;
  fontVariationSettings: string;
  fontWeight: 'normal' | 'bold' | 'bolder' | 'lighter' | '100' | '200' | '300' | '400' | '500' | '600' | '700' | '800' | '900' | number;
  hyphenateCharacter: string;
  hyphenateLimitChars: string;
  hyphens: 'none' | 'manual' | 'auto' | GlobalCssKeyword;
  includeFontPadding: boolean; // React Native Android
  letterSpacing: DimensionValue;
  lineBreak: 'auto' | 'loose' | 'normal' | 'strict' | 'anywhere' | GlobalCssKeyword;
  lineHeight: DimensionValue;
  listStyle: string;
  listStyleImage: string;
  listStylePosition: 'inside' | 'outside' | GlobalCssKeyword;
  listStyleType: string;
  quotes: string;
  rubyAlign: 'start' | 'center' | 'space-between' | 'space-around' | GlobalCssKeyword;
  rubyPosition: 'over' | 'under' | 'alternate' | GlobalCssKeyword;
  tabSize: number | DimensionValue;
  textAlign: 'auto' | 'left' | 'right' | 'center' | 'justify' | 'start' | 'end' | 'match-parent' | GlobalCssKeyword;
  textAlignLast: 'auto' | 'start' | 'end' | 'left' | 'right' | 'center' | 'justify' | GlobalCssKeyword;
  textAlignVertical: 'auto' | 'top' | 'bottom' | 'center'; // React Native Android
  textCombineUpright: 'none' | 'all' | (string & {});
  textDecoration: string;
  textDecorationColor: ColorValue;
  textDecorationLine: 'none' | 'underline' | 'overline' | 'line-through' | 'underline line-through' | (string & {});
  textDecorationSkipInk: 'auto' | 'none' | 'all' | GlobalCssKeyword;
  textDecorationStyle: 'solid' | 'double' | 'dotted' | 'dashed' | 'wavy' | GlobalCssKeyword;
  textDecorationThickness: DimensionValue;
  textEmphasis: string;
  textEmphasisColor: ColorValue;
  textEmphasisPosition: string;
  textEmphasisStyle: string;
  textIndent: DimensionValue;
  textJustify: 'auto' | 'inter-word' | 'inter-character' | 'none' | GlobalCssKeyword;
  textOrientation: 'mixed' | 'upright' | 'sideways' | GlobalCssKeyword;
  textOverflow: 'clip' | 'ellipsis' | (string & {});
  textRendering: 'auto' | 'optimizeSpeed' | 'optimizeLegibility' | 'geometricPrecision' | GlobalCssKeyword;
  textShadow: string;
  textShadowColor: ColorValue; // React Native
  textShadowOffset: { width: number; height: number }; // React Native
  textShadowRadius: number; // React Native
  textTransform: 'none' | 'capitalize' | 'uppercase' | 'lowercase' | 'full-width' | 'full-size-kana' | GlobalCssKeyword;
  textUnderlineOffset: DimensionValue;
  textUnderlinePosition: 'auto' | 'under' | 'left' | 'right' | (string & {});
  textWrap: 'wrap' | 'nowrap' | 'balance' | 'pretty' | 'stable' | GlobalCssKeyword;
  unicodeBidi: 'normal' | 'embed' | 'isolate' | 'bidi-override' | 'isolate-override' | 'plaintext' | GlobalCssKeyword;
  verticalAlign: ['auto', 'baseline', 'sub', 'super', 'text-top', 'text-bottom', 'middle', 'top', 'bottom'] | DimensionValue;
  whiteSpace: 'normal' | 'nowrap' | 'pre' | 'pre-wrap' | 'pre-line' | 'break-spaces' | GlobalCssKeyword;
  wordBreak: 'normal' | 'break-all' | 'keep-all' | 'break-word' | GlobalCssKeyword;
  wordSpacing: DimensionValue;
  writingDirection: 'auto' | 'ltr' | 'rtl'; // React Native
  writingMode: 'horizontal-tb' | 'vertical-rl' | 'vertical-lr' | 'sideways-rl' | 'sideways-lr' | GlobalCssKeyword;

  // --- Multi-column, Tables & Paged Media ---
  breakAfter: 'auto' | 'avoid' | 'always' | 'all' | 'avoid-page' | 'page' | 'left' | 'right' | 'recto' | 'verso' | 'avoid-column' | 'column' | GlobalCssKeyword;
  breakBefore: 'auto' | 'avoid' | 'always' | 'all' | 'avoid-page' | 'page' | 'left' | 'right' | 'recto' | 'verso' | 'avoid-column' | 'column' | GlobalCssKeyword;
  breakInside: 'auto' | 'avoid' | 'avoid-page' | 'avoid-column' | GlobalCssKeyword;
  captionSide: 'top' | 'bottom' | GlobalCssKeyword;
  columnCount: number | 'auto' | GlobalCssKeyword;
  columnFill: 'auto' | 'balance' | GlobalCssKeyword;
  columnRule: string;
  columnRuleColor: ColorValue;
  columnRuleStyle: BorderStyleValue;
  columnRuleWidth: DimensionValue;
  columnSpan: 'none' | 'all' | GlobalCssKeyword;
  columnWidth: DimensionValue;
  columns: string;
  emptyCells: 'show' | 'hide' | GlobalCssKeyword;
  orphans: number | GlobalCssKeyword;
  tableLayout: 'auto' | 'fixed' | GlobalCssKeyword;
  widows: number | GlobalCssKeyword;

  // --- Scroll & Snap ---
  scrollBehavior: 'auto' | 'smooth' | GlobalCssKeyword;
  scrollMargin: DimensionValue;
  scrollMarginBlock: DimensionValue;
  scrollMarginBlockEnd: DimensionValue;
  scrollMarginBlockStart: DimensionValue;
  scrollMarginBottom: DimensionValue;
  scrollMarginInline: DimensionValue;
  scrollMarginInlineEnd: DimensionValue;
  scrollMarginInlineStart: DimensionValue;
  scrollMarginLeft: DimensionValue;
  scrollMarginRight: DimensionValue;
  scrollMarginTop: DimensionValue;
  scrollPadding: DimensionValue;
  scrollPaddingBlock: DimensionValue;
  scrollPaddingBlockEnd: DimensionValue;
  scrollPaddingBlockStart: DimensionValue;
  scrollPaddingBottom: DimensionValue;
  scrollPaddingInline: DimensionValue;
  scrollPaddingInlineEnd: DimensionValue;
  scrollPaddingInlineStart: DimensionValue;
  scrollPaddingLeft: DimensionValue;
  scrollPaddingRight: DimensionValue;
  scrollPaddingTop: DimensionValue;
  scrollSnapAlign: 'none' | 'start' | 'end' | 'center' | (string & {});
  scrollSnapStop: 'normal' | 'always' | GlobalCssKeyword;
  scrollSnapType: string;
  scrollbarColor: string;
  scrollbarGutter: 'auto' | 'stable' | 'stable both-edges' | GlobalCssKeyword;
  scrollbarWidth: 'auto' | 'thin' | 'none' | GlobalCssKeyword;

  // --- Transforms, Transitions & Animations ---
  animation: string;
  animationComposition: 'replace' | 'add' | 'accumulate' | (string & {});
  animationDelay: string;
  animationDirection: 'normal' | 'reverse' | 'alternate' | 'alternate-reverse' | (string & {});
  animationDuration: string;
  animationFillMode: 'none' | 'forwards' | 'backwards' | 'both' | (string & {});
  animationIterationCount: number | 'infinite' | (string & {});
  animationName: string;
  animationPlayState: 'running' | 'paused' | (string & {});
  animationTimeline: string;
  animationTimingFunction: string;
  offset: string;
  offsetAnchor: string;
  offsetDistance: DimensionValue;
  offsetPath: string;
  offsetPosition: string;
  offsetRotate: string;
  perspective: DimensionValue;
  perspectiveOrigin: string;
  rotate: string;
  scale: number | string;
  transform: TransformItem[] | string;
  transformBox: 'content-box' | 'border-box' | 'fill-box' | 'stroke-box' | 'view-box' | GlobalCssKeyword;
  transformOrigin: string | number[];
  transformStyle: 'flat' | 'preserve-3d' | GlobalCssKeyword;
  transition: string;
  transitionBehavior: 'normal' | 'allow-discrete' | (string & {});
  transitionDelay: string;
  transitionDuration: string;
  transitionProperty: string;
  transitionTimingFunction: string;
  translate: string;

  // --- Counters & Content ---
  content: string;
  counterIncrement: string;
  counterReset: string;
  counterSet: string;

  // --- Deprecated React Native Transform Props ---
  /** @deprecated Use `transform` array instead */
  decomposedMatrix: unknown;
  /** @deprecated Use `transform` array instead */
  rotation: number;
  /** @deprecated Use `transform` array instead */
  scaleX: number;
  /** @deprecated Use `transform` array instead */
  scaleY: number;
  /** @deprecated Use `transform` array instead */
  transformMatrix: number[];
  /** @deprecated Use `transform` array instead */
  translateX: number;
  /** @deprecated Use `transform` array instead */
  translateY: number;
}

// 3. Union Type of All Attribute Keys
export type StyleAttributeKey = keyof StyleAttributesMap;

// 4. Runtime Dictionary of Valid Enum Values / Expected Data Types
const BORDER_STYLES = ['none', 'hidden', 'dotted', 'dashed', 'solid', 'double', 'groove', 'ridge', 'inset', 'outset'] as const;
const OVERFLOW_VALUES = ['visible', 'hidden', 'clip', 'scroll', 'auto'] as const;
const OVERSCROLL_VALUES = ['auto', 'contain', 'none'] as const;

export const StylesAttributes = {
  // --- Layout, Box Model & Positioning ---
  aspectRatio: 'number | string',
  bottom: 'DimensionValue',
  boxSizing: ['border-box', 'content-box'],
  clear: ['none', 'left', 'right', 'both', 'inline-start', 'inline-end'],
  contain: 'string',
  containIntrinsicBlockSize: 'DimensionValue',
  containIntrinsicHeight: 'DimensionValue',
  containIntrinsicInlineSize: 'DimensionValue',
  containIntrinsicSize: 'DimensionValue',
  containIntrinsicWidth: 'DimensionValue',
  container: 'string',
  containerName: 'string',
  containerType: ['normal', 'size', 'inline-size'],
  contentVisibility: ['visible', 'auto', 'hidden'],
  direction: ['inherit', 'ltr', 'rtl'],
  display: ['none', 'flex', 'contents', 'block', 'inline', 'inline-block', 'inline-flex', 'grid', 'inline-grid', 'table', 'table-row', 'table-cell', 'flow-root', 'list-item'],
  end: 'DimensionValue',
  float: ['none', 'left', 'right', 'inline-start', 'inline-end'],
  height: 'DimensionValue',
  inset: 'DimensionValue',
  insetBlock: 'DimensionValue',
  insetBlockEnd: 'DimensionValue',
  insetBlockStart: 'DimensionValue',
  insetInline: 'DimensionValue',
  insetInlineEnd: 'DimensionValue',
  insetInlineStart: 'DimensionValue',
  isolation: ['auto', 'isolate'],
  left: 'DimensionValue',
  margin: 'DimensionValue',
  marginBlock: 'DimensionValue',
  marginBlockEnd: 'DimensionValue',
  marginBlockStart: 'DimensionValue',
  marginBottom: 'DimensionValue',
  marginEnd: 'DimensionValue',
  marginHorizontal: 'DimensionValue',
  marginInline: 'DimensionValue',
  marginInlineEnd: 'DimensionValue',
  marginInlineStart: 'DimensionValue',
  marginLeft: 'DimensionValue',
  marginRight: 'DimensionValue',
  marginStart: 'DimensionValue',
  marginTop: 'DimensionValue',
  marginVertical: 'DimensionValue',
  maxBlockSize: 'DimensionValue',
  maxHeight: 'DimensionValue',
  maxInlineSize: 'DimensionValue',
  maxWidth: 'DimensionValue',
  minBlockSize: 'DimensionValue',
  minHeight: 'DimensionValue',
  minInlineSize: 'DimensionValue',
  minWidth: 'DimensionValue',
  overflow: OVERFLOW_VALUES,
  overflowAnchor: ['auto', 'none'],
  overflowBlock: OVERFLOW_VALUES,
  overflowClipMargin: 'DimensionValue',
  overflowInline: OVERFLOW_VALUES,
  overflowWrap: ['normal', 'break-word', 'anywhere'],
  overflowX: OVERFLOW_VALUES,
  overflowY: OVERFLOW_VALUES,
  overscrollBehavior: OVERSCROLL_VALUES,
  overscrollBehaviorBlock: OVERSCROLL_VALUES,
  overscrollBehaviorInline: OVERSCROLL_VALUES,
  overscrollBehaviorX: OVERSCROLL_VALUES,
  overscrollBehaviorY: OVERSCROLL_VALUES,
  padding: 'DimensionValue',
  paddingBlock: 'DimensionValue',
  paddingBlockEnd: 'DimensionValue',
  paddingBlockStart: 'DimensionValue',
  paddingBottom: 'DimensionValue',
  paddingEnd: 'DimensionValue',
  paddingHorizontal: 'DimensionValue',
  paddingInline: 'DimensionValue',
  paddingInlineEnd: 'DimensionValue',
  paddingInlineStart: 'DimensionValue',
  paddingLeft: 'DimensionValue',
  paddingRight: 'DimensionValue',
  paddingStart: 'DimensionValue',
  paddingTop: 'DimensionValue',
  paddingVertical: 'DimensionValue',
  position: ['absolute', 'relative', 'static', 'fixed', 'sticky'],
  right: 'DimensionValue',
  start: 'DimensionValue',
  top: 'DimensionValue',
  visibility: ['visible', 'hidden', 'collapse'],
  width: 'DimensionValue',
  zIndex: 'number | "auto"',

  // --- Flexbox & Grid ---
  alignContent: ['flex-start', 'flex-end', 'center', 'stretch', 'space-between', 'space-around', 'space-evenly', 'start', 'end', 'normal', 'baseline'],
  alignItems: ['flex-start', 'flex-end', 'center', 'stretch', 'baseline', 'start', 'end', 'self-start', 'self-end', 'normal'],
  alignSelf: ['auto', 'flex-start', 'flex-end', 'center', 'stretch', 'baseline', 'start', 'end', 'self-start', 'self-end', 'normal'],
  columnGap: 'DimensionValue',
  flex: 'number | string',
  flexBasis: 'DimensionValue',
  flexDirection: ['row', 'column', 'row-reverse', 'column-reverse'],
  flexFlow: 'string',
  flexGrow: 'number',
  flexShrink: 'number',
  flexWrap: ['wrap', 'nowrap', 'wrap-reverse'],
  gap: 'DimensionValue',
  grid: 'string',
  gridArea: 'string',
  gridAutoColumns: 'string',
  gridAutoFlow: ['row', 'column', 'dense', 'row dense', 'column dense'],
  gridAutoRows: 'string',
  gridColumn: 'string',
  gridColumnEnd: 'number | string',
  gridColumnStart: 'number | string',
  gridRow: 'string',
  gridRowEnd: 'number | string',
  gridRowStart: 'number | string',
  gridTemplate: 'string',
  gridTemplateAreas: 'string',
  gridTemplateColumns: 'string',
  gridTemplateRows: 'string',
  justifyContent: ['flex-start', 'flex-end', 'center', 'space-between', 'space-around', 'space-evenly', 'start', 'end', 'left', 'right', 'normal', 'stretch'],
  justifyItems: ['auto', 'normal', 'stretch', 'center', 'start', 'end', 'flex-start', 'flex-end', 'self-start', 'self-end', 'left', 'right', 'baseline'],
  justifySelf: ['auto', 'normal', 'stretch', 'center', 'start', 'end', 'flex-start', 'flex-end', 'self-start', 'self-end', 'left', 'right', 'baseline'],
  order: 'number',
  placeContent: 'string',
  placeItems: 'string',
  placeSelf: 'string',
  rowGap: 'DimensionValue',

  // --- Borders, Outlines & Corners ---
  border: 'string',
  borderBlock: 'string',
  borderBlockColor: 'color',
  borderBlockEnd: 'string',
  borderBlockEndColor: 'color',
  borderBlockEndStyle: BORDER_STYLES,
  borderBlockEndWidth: 'DimensionValue',
  borderBlockStart: 'string',
  borderBlockStartColor: 'color',
  borderBlockStartStyle: BORDER_STYLES,
  borderBlockStartWidth: 'DimensionValue',
  borderBlockStyle: BORDER_STYLES,
  borderBlockWidth: 'DimensionValue',
  borderBottom: 'string',
  borderBottomColor: 'color',
  borderBottomEndRadius: 'DimensionValue',
  borderBottomLeftRadius: 'DimensionValue',
  borderBottomRightRadius: 'DimensionValue',
  borderBottomStartRadius: 'DimensionValue',
  borderBottomStyle: BORDER_STYLES,
  borderBottomWidth: 'DimensionValue',
  borderCollapse: ['collapse', 'separate'],
  borderColor: 'color',
  borderCurve: ['circular', 'continuous'],
  borderEndColor: 'color',
  borderEndEndRadius: 'DimensionValue',
  borderEndStartRadius: 'DimensionValue',
  borderEndStyle: BORDER_STYLES,
  borderEndWidth: 'DimensionValue',
  borderImage: 'string',
  borderImageOutset: 'DimensionValue',
  borderImageRepeat: ['stretch', 'repeat', 'round', 'space'],
  borderImageSlice: 'number | string',
  borderImageSource: 'string',
  borderImageWidth: 'DimensionValue',
  borderInline: 'string',
  borderInlineColor: 'color',
  borderInlineEnd: 'string',
  borderInlineEndColor: 'color',
  borderInlineEndStyle: BORDER_STYLES,
  borderInlineEndWidth: 'DimensionValue',
  borderInlineStart: 'string',
  borderInlineStartColor: 'color',
  borderInlineStartStyle: BORDER_STYLES,
  borderInlineStartWidth: 'DimensionValue',
  borderInlineStyle: BORDER_STYLES,
  borderInlineWidth: 'DimensionValue',
  borderLeft: 'string',
  borderLeftColor: 'color',
  borderLeftStyle: BORDER_STYLES,
  borderLeftWidth: 'DimensionValue',
  borderRadius: 'DimensionValue',
  borderRight: 'string',
  borderRightColor: 'color',
  borderRightStyle: BORDER_STYLES,
  borderRightWidth: 'DimensionValue',
  borderSpacing: 'DimensionValue',
  borderStartColor: 'color',
  borderStartEndRadius: 'DimensionValue',
  borderStartStartRadius: 'DimensionValue',
  borderStartStyle: BORDER_STYLES,
  borderStartWidth: 'DimensionValue',
  borderStyle: BORDER_STYLES,
  borderTop: 'string',
  borderTopColor: 'color',
  borderTopEndRadius: 'DimensionValue',
  borderTopLeftRadius: 'DimensionValue',
  borderTopRightRadius: 'DimensionValue',
  borderTopStartRadius: 'DimensionValue',
  borderTopStyle: BORDER_STYLES,
  borderTopWidth: 'DimensionValue',
  borderWidth: 'DimensionValue',
  outline: 'string',
  outlineColor: 'color',
  outlineOffset: 'DimensionValue',
  outlineStyle: ['none', 'hidden', 'dotted', 'dashed', 'solid', 'double', 'groove', 'ridge', 'inset', 'outset', 'auto'],
  outlineWidth: 'DimensionValue',

  // --- Backgrounds, Appearance, Shadows & Visual Effects ---
  accentColor: 'color',
  appearance: ['none', 'auto', 'menulist-button', 'textfield'],
  backdropFilter: 'string',
  backfaceVisibility: ['visible', 'hidden'],
  background: 'string',
  backgroundAttachment: ['scroll', 'fixed', 'local'],
  backgroundBlendMode: 'string',
  backgroundClip: ['border-box', 'padding-box', 'content-box', 'text'],
  backgroundColor: 'color',
  backgroundImage: 'string | GradientObject[]',
  backgroundOrigin: ['border-box', 'padding-box', 'content-box'],
  backgroundPosition: 'string',
  backgroundPositionX: 'DimensionValue',
  backgroundPositionY: 'DimensionValue',
  backgroundRepeat: ['repeat', 'repeat-x', 'repeat-y', 'no-repeat', 'space', 'round'],
  backgroundSize: 'string',
  boxDecorationBreak: ['slice', 'clone'],
  boxShadow: 'string | BoxShadowValue[]',
  caretColor: 'color',
  clipPath: 'string',
  colorScheme: ['normal', 'light', 'dark', 'light dark'],
  cursor: [
    'auto', 'default', 'none', 'context-menu', 'help', 'pointer', 'progress', 'wait',
    'cell', 'crosshair', 'text', 'vertical-text', 'alias', 'copy', 'move', 'no-drop',
    'not-allowed', 'grab', 'grabbing', 'all-scroll', 'col-resize', 'row-resize',
    'n-resize', 'e-resize', 's-resize', 'w-resize', 'ne-resize', 'nw-resize',
    'se-resize', 'sw-resize', 'ew-resize', 'ns-resize', 'nesw-resize', 'nwse-resize',
    'zoom-in', 'zoom-out',
  ],
  elevation: 'number',
  filter: 'string | FilterFunction[]',
  forcedColorAdjust: ['auto', 'none'],
  imageOrientation: ['from-image', 'none'],
  imageRendering: ['auto', 'crisp-edges', 'pixelated'],
  mask: 'string',
  maskClip: 'string',
  maskComposite: ['add', 'subtract', 'intersect', 'exclude'],
  maskImage: 'string',
  maskMode: ['alpha', 'luminance', 'match-source'],
  maskOrigin: 'string',
  maskPosition: 'string',
  maskRepeat: 'string',
  maskSize: 'string',
  maskType: ['luminance', 'alpha'],
  mixBlendMode: [
    'normal', 'multiply', 'screen', 'overlay', 'darken', 'lighten', 'color-dodge',
    'color-burn', 'hard-light', 'soft-light', 'difference', 'exclusion', 'hue',
    'saturation', 'color', 'luminosity', 'plus-darker', 'plus-lighter',
  ],
  objectFit: ['cover', 'contain', 'fill', 'scale-down', 'none'],
  objectPosition: 'string',
  opacity: 'number',
  overlayColor: 'color',
  pointerEvents: [
    'box-none', 'none', 'box-only', 'auto', 'visiblePainted', 'visibleFill',
    'visibleStroke', 'visible', 'painted', 'fill', 'stroke', 'all',
  ],
  printColorAdjust: ['economy', 'exact'],
  resize: ['none', 'both', 'horizontal', 'vertical', 'block', 'inline'],
  resizeMode: ['cover', 'contain', 'stretch', 'repeat', 'center'],
  shadowColor: 'color',
  shadowOffset: '{ width: number, height: number }',
  shadowOpacity: 'number',
  shadowRadius: 'number',
  tintColor: 'color',
  touchAction: ['auto', 'none', 'pan-x', 'pan-left', 'pan-right', 'pan-y', 'pan-up', 'pan-down', 'pinch-zoom', 'manipulation'],
  userSelect: ['auto', 'text', 'none', 'contain', 'all'],
  willChange: 'string',

  // --- Typography, Text & Lists ---
  color: 'color',
  font: 'string',
  fontFamily: 'string',
  fontFeatureSettings: 'string',
  fontKerning: ['auto', 'normal', 'none'],
  fontLanguageOverride: 'string',
  fontOpticalSizing: ['auto', 'none'],
  fontPalette: ['normal', 'light', 'dark'],
  fontSize: 'DimensionValue',
  fontSizeAdjust: 'number | "none"',
  fontStretch: 'string',
  fontStyle: ['normal', 'italic', 'oblique'],
  fontSynthesis: 'string',
  fontSynthesisPosition: ['auto', 'none'],
  fontSynthesisSmallCaps: ['auto', 'none'],
  fontSynthesisStyle: ['auto', 'none'],
  fontSynthesisWeight: ['auto', 'none'],
  fontVariant: ['small-caps', 'oldstyle-nums', 'lining-nums', 'tabular-nums', 'proportional-nums'],
  fontVariantAlternates: 'string',
  fontVariantCaps: ['normal', 'small-caps', 'all-small-caps', 'petite-caps', 'all-petite-caps', 'unicase', 'titling-caps'],
  fontVariantEastAsian: 'string',
  fontVariantEmoji: ['normal', 'text', 'emoji', 'unicode'],
  fontVariantLigatures: 'string',
  fontVariantNumeric: 'string',
  fontVariantPosition: ['normal', 'sub', 'super'],
  fontVariationSettings: 'string',
  fontWeight: ['normal', 'bold', 'bolder', 'lighter', '100', '200', '300', '400', '500', '600', '700', '800', '900'],
  hyphenateCharacter: 'string',
  hyphenateLimitChars: 'string',
  hyphens: ['none', 'manual', 'auto'],
  includeFontPadding: 'boolean',
  letterSpacing: 'DimensionValue',
  lineBreak: ['auto', 'loose', 'normal', 'strict', 'anywhere'],
  lineHeight: 'DimensionValue',
  listStyle: 'string',
  listStyleImage: 'string',
  listStylePosition: ['inside', 'outside'],
  listStyleType: 'string',
  quotes: 'string',
  rubyAlign: ['start', 'center', 'space-between', 'space-around'],
  rubyPosition: ['over', 'under', 'alternate'],
  tabSize: 'DimensionValue',
  textAlign: ['auto', 'left', 'right', 'center', 'justify', 'start', 'end', 'match-parent'],
  textAlignLast: ['auto', 'start', 'end', 'left', 'right', 'center', 'justify'],
  textAlignVertical: ['auto', 'top', 'bottom', 'center'],
  textCombineUpright: ['none', 'all'],
  textDecoration: 'string',
  textDecorationColor: 'color',
  textDecorationLine: ['none', 'underline', 'overline', 'line-through', 'underline line-through'],
  textDecorationSkipInk: ['auto', 'none', 'all'],
  textDecorationStyle: ['solid', 'double', 'dotted', 'dashed', 'wavy'],
  textDecorationThickness: 'DimensionValue',
  textEmphasis: 'string',
  textEmphasisColor: 'color',
  textEmphasisPosition: 'string',
  textEmphasisStyle: 'string',
  textIndent: 'DimensionValue',
  textJustify: ['auto', 'inter-word', 'inter-character', 'none'],
  textOrientation: ['mixed', 'upright', 'sideways'],
  textOverflow: ['clip', 'ellipsis'],
  textRendering: ['auto', 'optimizeSpeed', 'optimizeLegibility', 'geometricPrecision'],
  textShadow: 'string',
  textShadowColor: 'color',
  textShadowOffset: '{ width: number, height: number }',
  textShadowRadius: 'number',
  textTransform: ['none', 'capitalize', 'uppercase', 'lowercase', 'full-width', 'full-size-kana'],
  textUnderlineOffset: 'DimensionValue',
  textUnderlinePosition: ['auto', 'under', 'left', 'right'],
  textWrap: ['wrap', 'nowrap', 'balance', 'pretty', 'stable'],
  unicodeBidi: ['normal', 'embed', 'isolate', 'bidi-override', 'isolate-override', 'plaintext'],
  verticalAlign: ['auto', 'baseline', 'sub', 'super', 'text-top', 'text-bottom', 'middle', 'top', 'bottom'],
  whiteSpace: ['normal', 'nowrap', 'pre', 'pre-wrap', 'pre-line', 'break-spaces'],
  wordBreak: ['normal', 'break-all', 'keep-all', 'break-word'],
  wordSpacing: 'DimensionValue',
  writingDirection: ['auto', 'ltr', 'rtl'],
  writingMode: ['horizontal-tb', 'vertical-rl', 'vertical-lr', 'sideways-rl', 'sideways-lr'],

  // --- Multi-column, Tables & Paged Media ---
  breakAfter: ['auto', 'avoid', 'always', 'all', 'avoid-page', 'page', 'left', 'right', 'recto', 'verso', 'avoid-column', 'column'],
  breakBefore: ['auto', 'avoid', 'always', 'all', 'avoid-page', 'page', 'left', 'right', 'recto', 'verso', 'avoid-column', 'column'],
  breakInside: ['auto', 'avoid', 'avoid-page', 'avoid-column'],
  captionSide: ['top', 'bottom'],
  columnCount: 'number | "auto"',
  columnFill: ['auto', 'balance'],
  columnRule: 'string',
  columnRuleColor: 'color',
  columnRuleStyle: BORDER_STYLES,
  columnRuleWidth: 'DimensionValue',
  columnSpan: ['none', 'all'],
  columnWidth: 'DimensionValue',
  columns: 'string',
  emptyCells: ['show', 'hide'],
  orphans: 'number',
  tableLayout: ['auto', 'fixed'],
  widows: 'number',

  // --- Scroll & Snap ---
  scrollBehavior: ['auto', 'smooth'],
  scrollMargin: 'DimensionValue',
  scrollMarginBlock: 'DimensionValue',
  scrollMarginBlockEnd: 'DimensionValue',
  scrollMarginBlockStart: 'DimensionValue',
  scrollMarginBottom: 'DimensionValue',
  scrollMarginInline: 'DimensionValue',
  scrollMarginInlineEnd: 'DimensionValue',
  scrollMarginInlineStart: 'DimensionValue',
  scrollMarginLeft: 'DimensionValue',
  scrollMarginRight: 'DimensionValue',
  scrollMarginTop: 'DimensionValue',
  scrollPadding: 'DimensionValue',
  scrollPaddingBlock: 'DimensionValue',
  scrollPaddingBlockEnd: 'DimensionValue',
  scrollPaddingBlockStart: 'DimensionValue',
  scrollPaddingBottom: 'DimensionValue',
  scrollPaddingInline: 'DimensionValue',
  scrollPaddingInlineEnd: 'DimensionValue',
  scrollPaddingInlineStart: 'DimensionValue',
  scrollPaddingLeft: 'DimensionValue',
  scrollPaddingRight: 'DimensionValue',
  scrollPaddingTop: 'DimensionValue',
  scrollSnapAlign: ['none', 'start', 'end', 'center'],
  scrollSnapStop: ['normal', 'always'],
  scrollSnapType: 'string',
  scrollbarColor: 'string',
  scrollbarGutter: ['auto', 'stable', 'stable both-edges'],
  scrollbarWidth: ['auto', 'thin', 'none'],

  // --- Transforms, Transitions & Animations ---
  animation: 'string',
  animationComposition: ['replace', 'add', 'accumulate'],
  animationDelay: 'string',
  animationDirection: ['normal', 'reverse', 'alternate', 'alternate-reverse'],
  animationDuration: 'string',
  animationFillMode: ['none', 'forwards', 'backwards', 'both'],
  animationIterationCount: 'number | "infinite"',
  animationName: 'string',
  animationPlayState: ['running', 'paused'],
  animationTimeline: 'string',
  animationTimingFunction: 'string',
  offset: 'string',
  offsetAnchor: 'string',
  offsetDistance: 'DimensionValue',
  offsetPath: 'string',
  offsetPosition: 'string',
  offsetRotate: 'string',
  perspective: 'DimensionValue',
  perspectiveOrigin: 'string',
  rotate: 'string',
  scale: 'number | string',
  transform: 'TransformItem[] | string',
  transformBox: ['content-box', 'border-box', 'fill-box', 'stroke-box', 'view-box'],
  transformOrigin: 'string | number[]',
  transformStyle: ['flat', 'preserve-3d'],
  transition: 'string',
  transitionBehavior: ['normal', 'allow-discrete'],
  transitionDelay: 'string',
  transitionDuration: 'string',
  transitionProperty: 'string',
  transitionTimingFunction: 'string',
  translate: 'string',

  // --- Counters & Content ---
  content: 'string',
  counterIncrement: 'string',
  counterReset: 'string',
  counterSet: 'string',

  // --- Deprecated React Native Transform Props ---
  decomposedMatrix: 'deprecated',
  rotation: 'deprecated (number)',
  scaleX: 'deprecated (number)',
  scaleY: 'deprecated (number)',
  transformMatrix: 'deprecated (number[])',
  translateX: 'deprecated (number)',
  translateY: 'deprecated (number)',
} as const satisfies Record<StyleAttributeKey, readonly string[] | string>;
