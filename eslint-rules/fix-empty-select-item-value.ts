import type { Rule } from 'eslint';
import type { JSXElement, JSXAttribute, Literal 

export default {
  meta: {
    type: 'problem',
    docs: {
      description: 'Fix empty string values in Sel
      category: 'Possible Errors',
    },
    fixable: 'code',
    schema: [],
    messages: {
      emptyValue: 'SelectItem value cannot be empt
    },
  },

  create(context: Rule.RuleContext): Rule.RuleListener 
    return {
      JSXElement(node: JSXElement) {
        const { openingElement } = node;

        if (openingElement.name?.type !== 'JSXIdentifier' ||
            openingElement.name.name !== 'SelectIt
          return;
        }

        const valueAttr = openingElement.attribute



