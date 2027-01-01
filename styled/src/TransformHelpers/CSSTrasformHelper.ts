import { types as t, NodePath } from "@babel/core";
import fs from "fs";
import * as filePath from "path";
import generate from "@babel/generator";
import { internalTranslation, tryFunc } from "../CSS/CSSTranslateFuncs";
import { newId, ValueIdentity } from "../config/CSSMethods";
import { parseExpression } from "@babel/parser";
function generateUniqueStyleId(counter: number): string {
  return `style___${isNaN(counter) ? 1 : counter}_${newId()}`;
}


/**
 * Checks if an AST expression is purely static (literals or static arrays/objects)
 * and does NOT reference external runtime variables like `data.width`.
 */
function isStaticNode(node: t.Node): boolean {
  if (
    t.isStringLiteral(node) ||
    t.isNumericLiteral(node) ||
    t.isBooleanLiteral(node) ||
    t.isNullLiteral(node)
  ) {
    return true;
  }

  // Allow negative/positive numbers like `-10`
  if (
    t.isUnaryExpression(node) &&
    (node.operator === "-" || node.operator === "+")
  ) {
    return isStaticNode(node.argument);
  }

  // Allow static arrays e.g. padding([10, 20])
  if (t.isArrayExpression(node)) {
    return node.elements.every((el) => el !== null && isStaticNode(el));
  }

  // Allow static objects
  if (t.isObjectExpression(node)) {
    return node.properties.every(
      (prop) =>
        t.isObjectProperty(prop) &&
        !prop.computed &&
        isStaticNode(prop.value)
    );
  }

  // Anything else (`data`, `data.width`, function calls, etc.) is dynamic
  return false;
}

/**
 * Safely attempts to resolve a JSX `css` expression at build time.
 * Returns `null` if it depends on runtime variables (e.g., `data.width`) or throws.
 */
export function tryEvaluateCss(valueNode: t.JSXAttribute["value"]): string | null {
  try {
    if (!valueNode) return null;

    // 1. Plain string attribute: css="co-red p-4"
    if (t.isStringLiteral(valueNode)) {
      return valueNode.value;
    }

    if (!t.isJSXExpressionContainer(valueNode)) {
      return null;
    }

    const expr = valueNode.expression;

    // 2. String inside braces: css={"co-red p-4"}
    if (t.isStringLiteral(expr)) {
      return expr.value;
    }

    // 3. Template literal: css={`wi-${data.width} co-red`}
    if (t.isTemplateLiteral(expr)) {
      // If ANY `${...}` is dynamic (like `data.width`), fail and skip!
      if (!expr.expressions.every((e) => isStaticNode(e))) {
        return null;
      }

      // Reconstruct static template literal string
      let result = "";
      expr.quasis.forEach((quasi, i) => {
        result += quasi.value.cooked ?? "";
        if (i < expr.expressions.length) {
          const valNode = expr.expressions[i] as t.StringLiteral | t.NumericLiteral;
          result += String(valNode.value);
        }
      });
      return result;
    }

    // 4. Arrow function: css={x => x.co("red").width(data.width)}
    if (t.isArrowFunctionExpression(expr)) {
      const code = generate(expr).code;
      const fn = new Function(`return (${code});`)();

      // Run your `tryFunc` with `toStr = true`.
      // Note: On error (e.g. `data.width` is undefined), `tryFunc` returns the original `fn`.
      const res = tryFunc(fn, true, true);

      // Reject if `tryFunc` failed (returned a function) or produced undefined/null/NaN
      if (typeof res !== "string" || /\b(undefined|null|NaN)\b/.test(res)) {
        return null;
      }

      return res;
    }

    return null;
  } catch {
    return null;
  }
}

// Shared core helper used by both JSXAttribute and CallExpression
function processCssValueNode(
  valueNode: t.JSXAttribute["value"],
  state: any,
  prop?: any,
): t.StringLiteral | null {
  const evaluated = tryEvaluateCss(valueNode);
  if (!evaluated) return null;

  if (
    typeof evaluated === "string" &&
    /^\.?style___[a-z0-9_]+$/i.test(evaluated.trim())
  ) {
    return null;
  }

  state.styleCounter = isNaN(state.styleCounter) ? 1 : state.styleCounter + 1;
  const styleKey = generateUniqueStyleId(state.styleCounter);
  const translated = internalTranslation(evaluated, `.${styleKey}`);



  console.warn("generated styleId", styleKey)
  if (typeof translated === "string" && translated === evaluated) return null;

  state.extractedStyles[styleKey] = translated;
  state.hasExtractedStyles = true;

  return { nodeValue: t.stringLiteral(`.${styleKey}`), parsedValue: translated };
}

// 1. Used in JSXAttribute visitor (raw JSX)
export const cssExpression = (attrPath: NodePath<t.JSXAttribute>, state: any) => {
  const replacement = processCssValueNode(attrPath.node.value, state);
  if (replacement) {
    attrPath.node.value = t.jsxExpressionContainer(replacement.nodeValue);
  }
};

export const cssCallExpression = (
  callPath: NodePath<t.CallExpression>,
  state: any
) => {
  let callee = callPath.node.callee;

  // Unwrap TypeScript's `(0, jsx_runtime_1.jsx)` SequenceExpression!
  if (t.isSequenceExpression(callee)) {
    callee = callee.expressions[callee.expressions.length - 1];
  }

  const isJsxCall =
    (t.isIdentifier(callee) &&
      /^(_jsx|_jsxs|_jsxDEV|jsx|jsxs|jsxDEV|createElement)$/.test(callee.name)) ||
    (t.isMemberExpression(callee) &&
      t.isIdentifier(callee.property) &&
      /^(_jsx|_jsxs|_jsxDEV|jsx|jsxs|jsxDEV|createElement)$/.test(callee.property.name));

  if (!isJsxCall) return;

  // Props object is the 2nd argument: (0, jsx_runtime_1.jsx)(Component, { css: ... })
  const propsArg = callPath.node.arguments[1];
  if (!t.isObjectExpression(propsArg)) return;

  for (const prop of propsArg.properties) {
    if (
      !t.isObjectProperty(prop) ||
      !t.isIdentifier(prop.key) ||
      prop.key.name !== "css"
    ) {
      continue;
    }

    const fakeAttrValue = t.isStringLiteral(prop.value)
      ? prop.value
      : t.isExpression(prop.value)
        ? t.jsxExpressionContainer(prop.value)
        : null;

    const replacement = processCssValueNode(fakeAttrValue, state, prop);
    if (replacement) {
      prop.value = replacement.nodeValue;
      const classes = ValueIdentity.getClasses(replacement.parsedValue);
      if (classes && classes.length > 0) {
        propsArg.properties.push(
          t.objectProperty(
            t.identifier("__classNames"),
            t.stringLiteral(Array.isArray(classes) ? classes.join(" ") : String(classes))
          )
        );
      }
    }
  }
};
/**
 * Called inside Program.exit to write the generated style file & inject the import
 */

const emitExtractedToApp = (programPath: NodePath<t.Program>, state: any) => {
  // 2. User app files: inject `registerDynamicStyles({ ... })` directly into the AST
  const registerFnId = programPath.scope.generateUidIdentifier("registerDynamicStyles");
  const stylesAstObject = parseExpression(JSON.stringify((state.extractedStyles)));

  programPath.node.body.unshift(
    t.importDeclaration(
      [t.importSpecifier(registerFnId, t.identifier("registerDynamicStyles"))],
      t.stringLiteral("react-native-short-style")
    ),
    t.expressionStatement(t.callExpression(registerFnId, [stylesAstObject]))
  );
}


export const emitExtractedStyles = (
  programPath: NodePath<t.Program>,
  state: any
) => {
  const rawFilename = state.file?.opts?.filename;
  const fullPath = rawFilename
    ? filePath.resolve(state.file.opts.root || process.cwd(), rawFilename)
    : undefined;

  const appRoot = state.file?.opts?.root || process.cwd();
  const appOutputRootFilePath = filePath.join(appRoot, ".react-native-short-style-generated-style", "appGlobalExtracted.js");
  const isLibBuild = process.env.RNSS_LIB_BUILD === "true";
  if (!isLibBuild) {
    emitExtractedToApp(programPath, state);
    return;
  }
  if (!rawFilename || !state.extractedStyles || Object.keys(state.extractedStyles).length === 0) {
    return;
  }

  const styleFileName = isLibBuild ? "globalExtracted.js" : "appGlobalExtracted.js";

  let outputFilePath;

  if (isLibBuild) {
    // Library build: write to the library's own dist/src folder
    const normalizedPluginDir = __dirname.replace(/\\/g, "/");
    const distRootMatch = normalizedPluginDir.match(/^(.*?\/dist)(?:\/|$)/);
    const distRoot = distRootMatch
      ? distRootMatch[1]
      : filePath.resolve(process.cwd(), "dist");

    outputFilePath = filePath.join(distRoot, "src", styleFileName);
  } else {
    // App build: write to .../node_modules/react-native-short-style/dist/src/appGlobalExtracted.js
    try {
      const pkgPath = require.resolve("react-native-short-style/package.json", {
        paths: [process.cwd(), __dirname],
      });
      outputFilePath = filePath.join(filePath.dirname(pkgPath), "dist", "src", styleFileName);
    } catch (e) {
      outputFilePath = filePath.resolve(
        process.cwd(),
        "node_modules",
        "react-native-short-style",
        "dist",
        "src",
        styleFileName
      );
    }
  }

  console.info("writing to", outputFilePath)
  const generatedFilePath = isLibBuild ? outputFilePath : appOutputRootFilePath;
  fs.mkdirSync(filePath.dirname(appOutputRootFilePath), { recursive: true });




  let prevContent = {};
  if (fs.existsSync(generatedFilePath)) {
    try {
      // Clear require cache first so you always read the latest version on disk
      delete require.cache[require.resolve(generatedFilePath)];
      prevContent = require(generatedFilePath)?.default;
    } catch { console.warn("could not import ", generatedFilePath, "it may be empty or corrapted") }
  }
  let content = state.extractedStyles;// NestedStyleSheet.create(state.extractedStyles);
  const fileContent = prevContent ?? {};
  if (JSON.stringify(state.extractedStyles) === JSON.stringify(fileContent[fullPath]))
    return;
  fileContent[fullPath] = content;
  const jsContent = `"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = ${JSON.stringify(fileContent, null, 2)};
`;

  fs.writeFileSync(generatedFilePath, jsContent, "utf-8");


  //if (isLibBuild)
  return
  // 2. User app files: inject `registerDynamicStyles({ ... })` directly into the AST
  const registerFnId = programPath.scope.generateUidIdentifier("registerDynamicStyles");
  const stylesAstObject = parseExpression(JSON.stringify(state.extractedStyles));

  programPath.node.body.unshift(
    t.importDeclaration(
      [t.importSpecifier(registerFnId, t.identifier("registerDynamicStyles"))],
      t.stringLiteral("react-native-short-style")
    ),
    t.expressionStatement(t.callExpression(registerFnId, [stylesAstObject]))
  );
};
