import { PluginObj, types as t, NodePath } from "@babel/core";
import { parseExpression } from "@babel/parser";
import { NestedStyleSheet } from "./src/CSS/NestedStyleSheet";
import fs from "fs";
import * as filePath from "path";
import generate from "@babel/generator";
import transform from 'css-to-react-native';
import { newId } from "./src/config/CSSMethods";
import { emitExtractedStyles, cssCallExpression, ifTrueExpression, injectIfSelector, IF_SELECTOR_NAME, lockMemoExpression, nestedSheetExpression } from "./src/TransformHelpers";




export default function LibTransformer(): PluginObj {
    return {
        visitor: {
            Program: {
                enter(programPath, state: any) {
                    const filename = (state.file?.opts?.filename || "").replace(/\\/g, "/");
                    if (
                        filename.includes("/styled/dist/") &&
                        process.env.RNSS_LIB_BUILD !== "true"
                    ) {
                        state.skipTransform = true;
                        return;
                    }

                    state.hasIfSelector = false;
                    // 1. Initialize style extraction state for this file
                    state.extractedStyles = {};
                    state.styleCounter = 0;
                    state.hasExtractedStyles = false;
                },

                exit(programPath, state: any) {
                    if (state.hasIfSelector) {
                        injectIfSelector(programPath);
                    }

                    // 2. Write generated styles and inject import if any css={...} was extracted
                    if (state.hasExtractedStyles) {
                        emitExtractedStyles(programPath, state);
                    }
                },
            },

            // 3. Handle css={...} attributes across all JSX elements
            /* JSXAttribute(attrPath: NodePath<t.JSXAttribute>, state: any) {
                 if (
                     t.isJSXIdentifier(attrPath.node.name) &&
                     attrPath.node.name.name === "css"
                 ) {
                     console.log("[1] Found css attr in:", state.file?.opts?.filename);
                     cssExpression(attrPath, state);
                 }
             },*/

            JSXElement(path: NodePath<t.JSXElement>, state: any) {
                try {
                    const attrs = path.node.openingElement.attributes;

                    const index = attrs.findIndex(
                        (attr) =>
                            t.isJSXAttribute(attr) &&
                            t.isJSXIdentifier(attr.name) &&
                            attr.name.name === "ifTrue"
                    );

                    if (index === -1) return;

                    const attr = attrs[index] as t.JSXAttribute;

                    if (!attr.value || !t.isJSXExpressionContainer(attr.value)) {
                        return;
                    }

                    const expr = attr.value.expression;

                    // Remove ifTrue from JSX
                    attrs.splice(index, 1);

                    // Clone JSX without ifTrue
                    const jsx = t.cloneNode(path.node, true);

                    // Mark that helper is needed
                    state.hasIfSelector = true;

                    // ifSelector(expr) !== false
                    const condition = t.binaryExpression(
                        "!==",
                        t.callExpression(t.identifier(IF_SELECTOR_NAME), [expr]),
                        t.booleanLiteral(false)
                    );

                    const replacement = t.conditionalExpression(
                        condition,
                        jsx,
                        t.nullLiteral()
                    );

                    if (path.parentPath.isJSXElement()) {
                        path.replaceWith(t.jsxExpressionContainer(replacement));
                    } else {
                        path.replaceWith(replacement);
                    }
                } catch (e) {
                    console.warn("its ok, ifTrue expression could not be handle");
                }
            },

            CallExpression(path, state) {
                lockMemoExpression(path, state);
                nestedSheetExpression(path);
                ifTrueExpression(path, state);
                cssCallExpression(path, state);
            },
        },
    };
}