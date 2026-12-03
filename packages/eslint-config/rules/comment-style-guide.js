// packages/eslint-config/rules/comment-style-guide.js
// enforces `&` instead of "and" & `w/` instead of "with" in comments

// * only a lowercase word w/ whitespace on both sides matches, so the fixer
// * can never reach into a URL, path, flag or identifier
const WORD_REPLACEMENTS = [
  {
    messageId: 'useAmpersand',
    pattern: /(?<=^|\s)and(?=\s|$)/g,
    replacement: '&',
  },
  {
    messageId: 'useWith',
    pattern: /(?<=^|\s)with(?=\s|$)/g,
    replacement: 'w/',
  },
]

// comments other tools read, such as @ts-expect-error, /// <reference>,
// #__PURE__, prettier-ignore & v8 ignore
const PRAGMA_PATTERN =
  /^\s*(?:[@#/]|[\w-]+-ignore\b|(?:v8|c8|istanbul)\s+ignore\b)/

// `//` & `/*` are both two characters, so comment text starts this far in
const COMMENT_OPENER_LENGTH = 2

const rule = {
  meta: {
    type: 'suggestion',
    docs: {
      description:
        'Enforce comment style abbreviations (& for and, w/ for with)',
      category: 'Stylistic Issues',
    },
    fixable: 'code',
    schema: [],
    messages: {
      useAmpersand: 'Use "&" instead of "and" in comments',
      useWith: 'Use "w/" instead of "with" in comments',
    },
  },

  create(context)
  {
    const { sourceCode } = context

    return {
      Program()
      {
        const eslintDirectives = new Set(sourceCode.getInlineConfigNodes())

        for (const comment of sourceCode.getAllComments())
        {
          // shebangs & directives are read by tools, so their text stays as is
          if (
            comment.type === 'Shebang' ||
            eslintDirectives.has(comment) ||
            PRAGMA_PATTERN.test(comment.value)
          )
          {
            continue
          }

          const textStart = comment.range[0] + COMMENT_OPENER_LENGTH

          for (const { messageId, pattern, replacement } of WORD_REPLACEMENTS)
          {
            const matches = [...comment.value.matchAll(pattern)]

            if (matches.length === 0)
            {
              continue
            }

            context.report({
              loc: comment.loc,
              messageId,
              // replace only the matched words, never the rest of the comment
              fix(fixer)
              {
                return matches.map((match) =>
                {
                  const start = textStart + match.index
                  const end = start + match[0].length
                  return fixer.replaceTextRange([start, end], replacement)
                })
              },
            })
          }
        }
      },
    }
  },
}

export default rule
