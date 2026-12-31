import { GenericViewProps, GenericView, StyledProps } from "../../Typse";
import { CMBuilder } from "../../styles";
const styledItems = new Map<string, any>();
export const CreateView = function <
    T extends object,
    P,
    S = StyledProps
>(view: any, name?: string, override?: boolean, withMem?: boolean) {
    name = name ?? view.displayName ?? view;
    let cacheName = (override ? name : view.displayName ?? name) + (withMem == true ? "true" : "");
    if (!styledItems.has(cacheName))
        styledItems.set(cacheName, new CMBuilder(name, view).fn(withMem ?? false));
    let View = styledItems.get(cacheName);
    View.displayName = `Styled(${name ?? cacheName})`;
    return View as any as GenericView<T, P, S> &
        ((props: GenericViewProps<T, Omit<P, "style">, S>) => React.ReactElement<P>);
};

export const CreateViewWithMem = function <
    T extends object,
    P,
    S = StyledProps
>(view: any, name?: string, override?: boolean) {
    return CreateView<T, P, S>(view, name, override, true);
};

// so we could know that this item was create by react-native-short-style
CreateView.prototype.CssStyleAble = CreateView.CssStyleAble = true;