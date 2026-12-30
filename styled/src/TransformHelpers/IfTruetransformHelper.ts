import { PluginObj, types as t, NodePath } from "@babel/core";
import { parseExpression } from "@babel/parser";
export const IF_SELECTOR_NAME = "__rnss_ifSelector";


export function injectIfSelector(
    program: NodePath<t.Program>
) {
    const helper = t.variableDeclaration("const", [
        t.variableDeclarator(
            t.identifier(IF_SELECTOR_NAME),
            t.arrowFunctionExpression(
                [
                    t.identifier("item"),
                ],
                t.blockStatement([
                    t.ifStatement(
                        t.logicalExpression(
                            "||",
                            t.binaryExpression(
                                "===",
                                t.identifier("item"),
                                t.nullLiteral()
                            ),
                            t.binaryExpression(
                                "===",
                                t.identifier("item"),
                                t.identifier("undefined")
                            )
                        ),
                        t.blockStatement([
                            t.returnStatement(
                                t.identifier("undefined")
                            )
                        ])
                    ),

                    t.ifStatement(
                        t.binaryExpression(
                            "===",
                            t.unaryExpression(
                                "typeof",
                                t.identifier("item")
                            ),
                            t.stringLiteral("function")
                        ),
                        t.blockStatement([
                            t.expressionStatement(
                                t.assignmentExpression(
                                    "=",
                                    t.identifier("item"),
                                    t.callExpression(
                                        t.identifier("item"),
                                        []
                                    )
                                )
                            )
                        ])
                    ),

                    t.returnStatement(
                        t.identifier("item")
                    )
                ])
            )
        ),
    ]);

    // Put it after imports
    let insertIndex = 0;

    while (
        insertIndex < program.node.body.length &&
        t.isImportDeclaration(
            program.node.body[insertIndex]
        )
    ) {
        insertIndex++;
    }

    program.node.body.splice(
        insertIndex,
        0,
        helper
    );
}


export const ifTrueExpression = (path, state) => {
    const callee = path.node.callee;

    let isJSXRuntime = false;

    if (t.isIdentifier(callee) && (callee.name === "jsx" || callee.name === "jsxs")) {
        isJSXRuntime = true;
    }

    // Handles: (0, jsx_runtime_1.jsx)
    if (t.isSequenceExpression(callee)) {
        const last = callee.expressions[callee.expressions.length - 1];

        if (
            t.isMemberExpression(last) &&
            t.isIdentifier(last.property) &&
            (last.property.name === "jsx" || last.property.name === "jsxs")
        ) {
            isJSXRuntime = true;
        }
    }

    if (!isJSXRuntime)
        return;


    const props = path.node.arguments[1];

    if (!t.isObjectExpression(props))
        return;


    const ifTrueIndex =
        props.properties.findIndex(
            prop =>
                t.isObjectProperty(prop) &&
                t.isIdentifier(prop.key) &&
                prop.key.name === "ifTrue"
        );


    if (ifTrueIndex === -1)
        return;


    const prop = props.properties[ifTrueIndex] as t.ObjectProperty;


    const condition = prop.value;


    // remove ifTrue
    props.properties.splice(ifTrueIndex, 1);


    state.hasIfSelector = true;


    const check =
        t.binaryExpression(
            "!==",
            t.callExpression(
                t.identifier(IF_SELECTOR_NAME),
                [
                    condition
                ]
            ),
            t.booleanLiteral(false)
        );


    path.replaceWith(
        t.conditionalExpression(
            check,
            path.node,
            t.nullLiteral()
        )
    );
};