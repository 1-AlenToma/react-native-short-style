import { PluginObj, types as t, NodePath } from "@babel/core";
import { newId } from "../config/CSSMethods";
export const lockMemoExpression = (path, state) => {
    const callee = path.node.callee;
    const memoId = "MemoId";


    const calleeNames = ["locMem", "locMemo"];
    if (!t.isIdentifier(callee) || !calleeNames.includes(callee.name)) {
        return;
    }


    // already transformed
    if (path.node.arguments.length > 0 && t.isStringLiteral(path.node.arguments[0]) && path.node.arguments[0].value.startsWith(memoId)) {
        return;
    }


    const Identifier = `${memoId}_${newId()}`;
    path.node.arguments.unshift(t.stringLiteral(Identifier));
}