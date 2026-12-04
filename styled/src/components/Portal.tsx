import * as React from "react";
import { PortalProps } from "../Typse";
import { globalData } from "../theme/ThemeContext";
import { useId } from "../hooks";

export const Portal = (props: PortalProps) => {
    const autoId = useId();
    const portalId = props.id ?? autoId;
    const visible = props.visible ?? true;
    React.useLayoutEffect(() => {
        globalData.portals.addElem(portalId, {
            visible,
            children: props.children,
        });

        return () => {
            globalData.portals.clean(portalId);
        };
    }, [portalId, visible, props.children]);

    return null;
};
