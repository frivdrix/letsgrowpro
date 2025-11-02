import type { Rule } from 'eslint';
import type { ImportDeclaration } from 'estree';

const IMAGE_IMPORT_PATH = '@/components/ui/image';

export default {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'Use Image component instead of
      category: 'Best Practices',
      recommended: true,
    },
    fixable: 'code',
    schema: [],
    messages: {
      useImageComponent: 'Use <Image> component in
    },
  },

  create(context: Rule.RuleContext): Rule.RuleListener 
    const { sourceCode, filename } = context;

    // Skip the whole components/ui folder
    if (filename.includes('components/ui/'

    let hasImageImport = false;
    let imageImportNode: ImportDeclaration | null 



