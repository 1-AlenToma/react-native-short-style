import { StandardTabBar } from "./StandardTabBar";
import { ReAnimateTabBar } from "./ReAnimateTabBar"
import { TabBarProps } from "../Typse";


export const TabBar = (props: TabBarProps & { useReanimated?: boolean }) => {
    return (props.useReanimated ? <ReAnimateTabBar {...props} /> : <StandardTabBar {...props} />)
}
