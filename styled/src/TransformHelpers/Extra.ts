import { PluginObj, types as t, NodePath } from "@babel/core";
import { parseExpression } from "@babel/parser";
import generate from "@babel/generator";
import fs from "fs";
import * as filePath from "path";

export function valueToAST(value: any): t.Expression {

    if (value?.__ast) {
        return value.__ast;
    }


    if (value === null)
        return t.nullLiteral();


    if (typeof value === "string")
        return t.stringLiteral(value);


    if (typeof value === "number")
        return t.numericLiteral(value);


    if (typeof value === "boolean")
        return t.booleanLiteral(value);


    if (Array.isArray(value)) {
        return t.arrayExpression(
            value.map(valueToAST)
        );
    }


    /*    if (typeof value === "function") {
            return t.identifier(value.name || "anonymous");
        }*/

    if (typeof value === "function") {
        const ast = parseExpression(
            value.toString()
        );

        return ast;
    }

    if (typeof value === "object") {

        const properties: t.ObjectExpression["properties"] = [];


        for (const [key, val] of Object.entries(value)) {

            let keyNode: t.Expression;

            if (/^[a-zA-Z_$][\w$]*$/.test(key)) {
                keyNode = t.identifier(key);
            }
            else {
                keyNode = t.stringLiteral(key);
            }


            properties.push(
                t.objectProperty(
                    keyNode,
                    valueToAST(val)
                )
            );
        }


        return t.objectExpression(properties);
    }


    throw new Error(
        "valueToAST - Unsupported value " + String(value)
    );
}

function resolveMemberExpression(
    node: t.MemberExpression,
    pathNode: NodePath
) {
    if (
        t.isIdentifier(node.object) &&
        node.object.name === "exports" &&
        t.isIdentifier(node.property)
    ) {

        const name = node.property.name;

        const program = pathNode.findParent(
            p => p.isProgram()
        );

        for (const stmt of program.node.body) {

            if (
                t.isExpressionStatement(stmt) &&
                t.isAssignmentExpression(stmt.expression)
            ) {

                const left = stmt.expression.left;

                if (
                    t.isMemberExpression(left) &&
                    t.isIdentifier(left.object) &&
                    left.object.name === "exports" &&
                    t.isIdentifier(left.property) &&
                    left.property.name === name
                ) {
                    return astToValue(
                        stmt.expression.right,
                        pathNode
                    );
                }
            }
        }
    }

    throw new Error(
        `Cannot resolve ${generate(node).code}`
    );

}



export function resolveIdentifier(
    node: t.Identifier,
    path: NodePath
): any {

    const binding = path.scope.getBinding(node.name);


    if (!binding) {
        throw new Error(
            `Cannot resolve "${node.name}". ` +
            `Only variables declared in the same file are supported.`
        );
    }


    const declaration = binding.path;


    if (
        declaration.isVariableDeclarator() &&
        declaration.node.init
    ) {

        return astToValue(
            declaration.node.init,
            declaration
        );
    }


    throw new Error(
        `Unsupported declaration of "${node.name}"`
    );
}


export function astToValue(
    node: t.Node,
    pathNode: NodePath
): any {
    if (t.isTemplateLiteral(node)) {

        // Fast path: no expressions
        if (node.expressions.length === 0) {
            return node.quasis[0].value.cooked;
        }

        try {
            const code = generate(node).code;
            return eval(code);
        } catch (e: any) {
            throw new Error(
                `Could not statically evaluate template literal:\n\n` +
                `${generate(node).code}\n\n` +
                `Reason: ${e.message}`
            );
        }
    }


    if (
        t.isCallExpression(node) &&
        t.isIdentifier(node.callee, { name: "require" }) &&
        node.arguments.length === 1 &&
        t.isStringLiteral(node.arguments[0])
    ) {

        return node.arguments[0].value;
    }

    // Arrow functions
    if (
        t.isArrowFunctionExpression(node) ||
        t.isFunctionExpression(node)
    ) {
        try {
            const code = generate(node).code;
            return eval(`(${code})`);
        } catch {
            return {
                __ast: node
            };
        }
    }



    if (t.isStringLiteral(node))
        return node.value;


    if (t.isNumericLiteral(node))
        return node.value;


    if (t.isBooleanLiteral(node))
        return node.value;



    // Resolve local variables
    if (t.isIdentifier(node)) {
        return resolveIdentifier(
            node,
            pathNode
        );
    }



    // Keep expressions
    if (
        t.isMemberExpression(node) ||
        t.isCallExpression(node) ||
        t.isConditionalExpression(node)
    ) {
        return {
            __ast: node
        };
    }




    if (t.isObjectExpression(node)) {

        const obj: any = {};


        for (const prop of node.properties) {


            // ...userDefined
            if (t.isSpreadElement(prop)) {

                let spreadValue;

                if (t.isIdentifier(prop.argument)) {

                    spreadValue = resolveIdentifier(
                        prop.argument,
                        pathNode
                    );

                } else if (t.isMemberExpression(prop.argument)) {

                    spreadValue = resolveMemberExpression(
                        prop.argument,
                        pathNode
                    );

                } else {
                    throw new Error(
                        "Unsupported spread: " +
                        generate(prop.argument).code
                    );
                }


                Object.assign(
                    obj,
                    spreadValue
                );

                continue;
            }




            if (!t.isObjectProperty(prop))
                continue;



            let key: string;


            if (t.isIdentifier(prop.key)) {
                key = prop.key.name;
            }
            else if (t.isStringLiteral(prop.key)) {
                key = prop.key.value;
            }
            else {
                throw new Error(
                    "Unsupported object key"
                );
            }



            obj[key] =
                astToValue(
                    prop.value,
                    pathNode
                );
        }


        return obj;
    }



    throw new Error(
        "Unsupported AST node: " + node.type
    );
}
