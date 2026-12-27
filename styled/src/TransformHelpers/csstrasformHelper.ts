import { PluginObj, types as t, NodePath } from "@babel/core";
import { parseExpression } from "@babel/parser";
import NestedStyleSheet from "./styles/NestedStyleSheet";
import fs from "fs";
import * as filePath from "path";
import generate from "@babel/generator";
import transform from 'css-to-react-native';
import { newId } from "./config/CSSMethods";
import { internalTranslation } from "./styles/csstranslateFuncs";


// 1. Parses arrow function builders like `x => x.co("red").p(4)`
function evaluateBuilderExpression(node: t.ArrowFunctionExpression): string | null {
  const tokens: string[] = [];
  let current: t.Expression | t.V8IntrinsicIdentifier = node.body as t.Expression;

  if (t.isBlockStatement(current)) {
    const ret = current.body.find((stmt) => t.isReturnStatement(stmt)) as t.ReturnStatement;
    if (!ret || !ret.argument) return null;
    current = ret.argument;
  }

  while (t.isCallExpression(current)) {
    const callee = current.callee;
    if (!t.isMemberExpression(callee) || !t.isIdentifier(callee.property)) {
      return null;
    }

    const methodName = callee.property.name;
    const args = current.arguments.map((arg) => {
      if (t.isStringLiteral(arg) || t.isNumericLiteral(arg)) return arg.value;
      return null;
    });

    if (args.some((a) => a === null)) return null;

    tokens.unshift(`${methodName}-${args.join("-")}`);
    current = callee.object;
  }

  const param = node.params[0];
  if (t.isIdentifier(current) && t.isIdentifier(param) && current.name === param.name) {
    return tokens.join(" ");
  }

  return null;
}

// 2. Called inside JSXAttribute visitor for every `css={...}` prop
export const cssExpression = (
  attrPath: NodePath<t.JSXAttribute>,
  state: any
) => {
  const valueNode = attrPath.node.value;
  if (!valueNode) return;

  let rawCss: string | null = null;

  if (t.isStringLiteral(valueNode)) {
    rawCss = valueNode.value;
  } else if (t.isJSXExpressionContainer(valueNode)) {
    const expr = valueNode.expression;

    if (t.isStringLiteral(expr)) {
      rawCss = expr.value;
    } else if (t.isTemplateLiteral(expr) && expr.expressions.length === 0) {
      rawCss = expr.quasis[0].value.cooked ?? null;
    } else if (t.isArrowFunctionExpression(expr)) {
      rawCss = evaluateBuilderExpression(expr);
    }
  }

  if (!rawCss) return;
  if (/^\.[a-zA-Z0-9_-]+$/.test(rawCss.trim())) return;

  state.styleCounter += 1;
  const styleKey = `style${state.styleCounter}`;
  const translated = internalTranslation(rawCss, `.${styleKey}`);

  if (typeof translated === "string") return;

  state.extractedStyles[styleKey] = translated;
  state.hasExtractedStyles = true;

  // Rewrite JSX attribute to: css={".style1"}
  attrPath.node.value = t.jsxExpressionContainer(t.stringLiteral(`.${styleKey}`));
};

// 3. Called inside Program.exit to write the file & inject the import
export const emitExtractedStyles = (
  programPath: NodePath<t.Program>,
  state: any
) => {
  const filename = state.file?.opts?.filename || "unknown.tsx";
  const cacheDir = path.resolve(
    process.cwd(),
    "node_modules/.cache/styled-extract"
  );
  fs.mkdirSync(cacheDir, { recursive: true });

  const safeName = path
    .relative(process.cwd(), filename)
    .replace(/[^a-zA-Z0-9]/g, "_");
  const styleFilePath = path.join(cacheDir, `${safeName}.styles.js`);

  fs.writeFileSync(
    styleFilePath,
    `export default ${JSON.stringify(state.extractedStyles, null, 2)};\n`,
    "utf-8"
  );

  const styleId = programPath.scope.generateUidIdentifier("extractedStyles");

  const importDecl = t.importDeclaration(
    [t.importDefaultSpecifier(styleId)],
    t.stringLiteral(styleFilePath)
  );

  const registerStmt = t.expressionStatement(
    t.callExpression(t.identifier("__registerDynamicStyles"), [styleId])
  );

  programPath.node.body.unshift(importDecl, registerStmt);
};
