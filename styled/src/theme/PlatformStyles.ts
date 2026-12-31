import { NestedStyleSheet } from "../CSS/NestedStyleSheet";

export const LibStyle = NestedStyleSheet.create(`
  /* ==========================================
     Forms & Inputs
     ========================================== */
  _formGroup {
    fl-1 fl-null-!web-!important flg-1 ali-center
    maw:90% mab-25
  }

  _formGroup > View:eq-of-type(1) {
    ._center fld-row _overflow
    wi-100% he-100% ma:5 pat-20 pat-0-!web
    bor:5 bow:.5 boc:gray !important
  }

  _formGroup > View > View {
    fl-1 flg-1 wi-100%
  }

  _formItem {
    ._overflow di-block-!web
    mih-50 par-5-!web
    bobc-.co-gray300 bobw-.8
  }

  _formItem > View {
    ._overflow fld-row juc-space-between-!web ali-center
    wi-100%-!web mah-95% pa-5
  }

  _formItem > View > View > View > Icon {
    mar-0 !web
  }

  _formItemCenter {
    ._center flg-1 ali-flex-end fld-null-!web juc-flex-end-!web
    mih-40
  }

  _formItemCenterLeft {
    mih-40 ali-center !web
  }

  _formItemCenterTop > TextInput {
    ouS-null
  }

  _formItemCenter > TextInput {
    fl-1 mih-90%-!web wi-100% pal-5
    bow-0 boc-.co-light bor-.bor-xs ous-none
  }

  /* ==========================================
     Buttons & Button Groups
     ========================================== */
  _button {
    fld-row pa-5 mab-5
    bor-5 bac-.co-primary
  }

  _button > Text, _button > Icon {
    mal-0
  }

  _button > Text {
    pal-2
  }

  _buttonGroup {
    fld-row wi-100% mih-40
  }

  _buttonGroupCenter {
    ._overflow ali-center
    wi-100% mih-40 mab-5
    boc-.co-gray500 bor-.bor-sm bow-.5
  }

  _buttonGroupButton {
    ._center ._overflow
    pa-5 he-100%
    borw-.5 boc-.co-gray400
  }

  View > _buttonGroupButton:last-child {
    boRW-0
  }

  _buttonGroupButton > Text {
    fos-.fos.sm fow-bold
  }

  /* ==========================================
     Sliders
     ========================================== */
  _slider {
    di-flex fld-row juc-space-between ali-center
    wi-100% mih-40
  }

  _sliderThumpWeb {
    po-relative to-null le-null
    mal--37% mat--35px
  }

  _sliderThump {
    ._abc ._center to:-35 le:-15 zi:100
    miw:50 pat:2 pab:2
    .fos-sm fow-bold tea:center
    boc:#CCC bor-5 bow:1 boc:#CCC
    ._sliderThumpWeb-!important-!web
  }

  _sliderButton {
    ._center fl-1
    wi-30 he-30 maw-30 pa-0 mal-5
  }

  _sliderButton > *:eq(0) {
    mar-0 mal-0
  }

  /* ==========================================
     Modals, Toasts & Alerts
     ========================================== */
  _modal {
    wi-80% wi-50%-!web-!important
  }

  _modalClose {
    ._abc ali-flex-end ri-0 to-null zi-3
    he-30 wi-30
    bac-transparent
  }

  _toast {
    ._abc ._overflow zi-1
    wi-80% maw-80% wi-null-!web pa-5 mih-30
    bor-.bor-sm boc-.co-gray400 .sh-sm
  }

  _toast > View, _toast > View * {
    bac-transparent !important
  }

  _toastProgressViewWeb {
    le:0 he:5
  }

  _toastProgressView {
    ._abc bo-0 zi-2
    he-8 wi-105%
    bac-transparent ._toastProgressViewWeb-!web-!important
  }

  _toast > View:eq-of-type(0) {
    ._center fld-row fl-0
    wi-100% he-100%
    .co-transparent !important
  }

  alertViewButtonContainer {
    fld:row ali:center fl-1 po-relative to-5
    mah-40 wi-100%
  }

  alertViewButtonContainer > TouchableOpacity {
    ._center fl-1
    he-100% bor-0-!important
  }

  alertViewButtonContainer TouchableOpacity > Text {
    tea-center fos-12 fow-bold
  }

  /* ==========================================
     Navigation, Headers & FAB
     ========================================== */
  header {
    bac-#292e34
  }

  header > Text {
    fos-.fos-lg co-.co-light fow-bold
  }

  headerLine {
    ._abc ._center fl-0 flg-1 to--10 zi-1
    wi-90% mah-30 pa-5
    bac-transparent bac-inherit-!web
  }

  headerLine > View {
    ali-center
  }

  headerLine > View > Text {
    fos-.fos-lg fow-bold
  }

  _tabBarMenu {
    ._overflow fl-1
    wi-100% he-40 mah-40
  }

  _fab {
    ._abc zi-.zi-md bac-.co-transparent
  }

  _fabCenter {
    ._center zi-2
    wi-50 he-50 pa-8
    bac-.co-transparent bor-.bor-circle
  }

  scrollMenuItem > View {
    fl-1
  }

  /* ==========================================
     States & Theme Modifiers
     ========================================== */
  _error {
    co-.co-light bac-.co-error
  }

  _info {
    co-.co-light bac-.co-info
  }

  _warning {
    co-.co-dark bac-.co-warning
  }

  _success {
    co-.co-light bac-.co-success
  }

  disabled {
    op-.8 bac-.co-gray400
  }

  selectedValue, selectedValue > * {
    bac-#007fff co-#FFFFFF !important
  }
`);

