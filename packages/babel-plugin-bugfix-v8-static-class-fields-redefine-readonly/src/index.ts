import type { NodePath, PluginPass, File } from "@babel/core";
import { types as t } from "@babel/core";
import { declare } from "@babel/helper-plugin-utils";

import {
  getPotentiallyBuggyFieldsIndexes,
  getNameOrLengthStaticFieldsIndexes,
  toRanges,
} from "./util.ts";

function buildFieldsReplacement(fields: t.ClassProperty[], file: File) {
  return t.staticBlock(
    fields.map(field => {
      const key =
        field.computed || !t.isIdentifier(field.key)
          ? field.key
          : t.stringLiteral(field.key.name);

      return t.expressionStatement(
        t.callExpression(file.addHelper("defineProperty"), [
          t.thisExpression(),
          key,
          field.value || t.buildUndefinedNode(),
        ]),
      );
    }),
  );
}

function redefineInPlace(field: NodePath<t.ClassProperty>, file: File) {
  const { node, scope } = field;
  const id = scope.generateUidIdentifierBasedOnNode(node.key, "key");
  scope.parent!.push({ id: t.cloneNode(id) });

  const [key] = field
    .get("key")
    .replaceWith(
      t.assignmentExpression(
        "=",
        id,
        t.callExpression(file.addHelper("toPropertyKey"), [node.key]),
      ),
    );
  scope.registerConstantViolation(key);

  node.value = t.memberExpression(
    t.callExpression(file.addHelper("defineProperty"), [
      t.thisExpression(),
      t.cloneNode(id),
      node.value || t.buildUndefinedNode(),
    ]),
    t.cloneNode(id),
    /* computed */ true,
  );
}

export default declare(api => {
  api.assertVersion(REQUIRED_VERSION("^7.0.0-0 || ^8.0.0"));

  const setPublicClassFields = api.assumption("setPublicClassFields");
  const redefinedFields = new WeakSet<t.Node>();

  return {
    name: "bugfix-v8-static-class-fields-redefine-readonly",

    visitor: {
      Class(this: PluginPass, path: NodePath<t.Class>) {
        const indexes = setPublicClassFields
          ? getNameOrLengthStaticFieldsIndexes(path)
          : getPotentiallyBuggyFieldsIndexes(path);

        const body = path.get("body.body");
        const ranges = toRanges(
          indexes.filter(index => {
            const field = body[index] as NodePath<t.ClassProperty>;
            if (redefinedFields.has(field.node)) return false;
            if (
              !field.node.computed ||
              field.get("key").isConstantExpression()
            ) {
              return true;
            }
            redefineInPlace(field, this.file);
            redefinedFields.add(field.node);
            return false;
          }),
        );

        for (let i = ranges.length - 1; i >= 0; i--) {
          const [start, end] = ranges[i];

          const startPath = path.get("body.body")[start];

          startPath.replaceWith(
            buildFieldsReplacement(
              path.node.body.body.slice(start, end) as t.ClassProperty[],
              this.file,
            ),
          );

          for (let j = end - 1; j > start; j--) {
            path.get("body.body")[j].remove();
          }
        }
      },
    },
  };
});
