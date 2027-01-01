import { IParent, Rule, SelectorPart, StyleContextType } from "../Typse";

const childrenAttributeCache = new WeakMap<Rule[], boolean>();

function hasChildrenAttributeInSelector(selector: SelectorPart[]): boolean {
    for (const part of selector) {
        if (part.attrs?.some(attribute => attribute.key === "children")) return true;

        for (const pseudo of part.pseudos ?? []) {
            if (!Array.isArray(pseudo.arg)) continue;
            if (pseudo.arg.some(nestedSelector => hasChildrenAttributeInSelector(nestedSelector))) return true;
        }
    }
    return false;
}

export function hasChildrenAttribute(rules: Rule[]): boolean {
    const cached = childrenAttributeCache.get(rules);
    if (cached !== undefined) return cached;

    const result = rules.some(rule =>
        rule.parsedSelector.some(selector => hasChildrenAttributeInSelector(selector))
    );
    childrenAttributeCache.set(rules, result);
    return result;
}

function areStringArraysEqual(left: string[], right: string[]): boolean {
    return left.length === right.length && left.every((value, index) => value === right[index]);
}

function arePropsEqual(
    left: Record<string, any>,
    right: Record<string, any>,
    compareChildren: boolean
): boolean {
    const leftKeys = Object.keys(left).filter(key => compareChildren || key !== "children");
    const rightKeys = Object.keys(right).filter(key => compareChildren || key !== "children");
    if (leftKeys.length !== rightKeys.length) return false;
    return leftKeys.every(key => Object.prototype.hasOwnProperty.call(right, key) && Object.is(left[key], right[key]));
}

function areChildrenPathsEqual(left: IParent["childrenPaths"], right: IParent["childrenPaths"]): boolean {
    if (left.size !== right.size) return false;
    for (const [key, value] of left) {
        const other = right.get(key);
        if (
            !other ||
            value.type !== other.type ||
            value.index !== other.index ||
            value.typeIndex !== other.typeIndex
        ) {
            return false;
        }
    }
    return true;
}

export function retainParentSnapshot(
    previous: IParent | undefined,
    next: IParent,
    reusable: boolean,
    compareChildren: boolean
): IParent {
    if (
        reusable &&
        previous &&
        previous.parent === next.parent &&
        previous.index === next.index &&
        previous.total === next.total &&
        previous.type === next.type &&
        areStringArraysEqual(previous.classPath, next.classPath) &&
        arePropsEqual(previous.props, next.props, compareChildren) &&
        areChildrenPathsEqual(previous.childrenPaths, next.childrenPaths)
    ) {
        return previous;
    }
    return next;
}

export function retainStyleContextValue(
    previous: StyleContextType | undefined,
    rules: Rule[],
    path: string[],
    parent: IParent
): StyleContextType {
    if (previous && previous.rules === rules && previous.path === path && previous.parent === parent) {
        return previous;
    }
    return { rules, path, parent };
}
