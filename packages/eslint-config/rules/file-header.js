// packages/eslint-config/rules/file-header.js
// validates file headers match `// path/from/repo/root.ts` w/ description on line 2

import path from 'node:path'

// a lone source path, i.e. a header whose file has since moved
const PATH_HEADER_PATTERN = /^[^\s:]+\.[cm]?[jt]sx?$/

const rule = {
  meta: {
    type: 'suggestion',
    docs: {
      description: 'Enforce file header comments with path and description',
      category: 'Stylistic Issues',
    },
    fixable: 'code',
    schema: [],
    messages: {
      missingHeader: 'File is missing a header comment with the file path',
      invalidPath:
        'File header path does not match actual file path. Expected: {{ expected }}',
      missingDescription: 'File header is missing a description on line 2',
    },
  },

  create(context)
  {
    const { sourceCode, filename, cwd } = context

    return {
      Program(node)
      {
        // unnamed input such as stdin has no path to compare against
        if (!path.isAbsolute(filename))
        {
          return
        }

        // relative to the lint working directory, so a checkout's own location
        // never leaks into the header; forward slashes on every platform
        const relativePath = path
          .relative(cwd, filename)
          .split(path.sep)
          .join('/')

        const comments = sourceCode.getAllComments()
        const firstComment = comments[0]

        // check if first comment exists & is on line 1
        if (!firstComment || firstComment.loc.start.line !== 1)
        {
          context.report({
            node,
            messageId: 'missingHeader',
            fix(fixer)
            {
              return fixer.insertTextBefore(node, `// ${relativePath}\n// \n\n`)
            },
          })
          return
        }

        // validate the path in the header
        if (firstComment.type !== 'Line')
        {
          context.report({
            node: firstComment,
            messageId: 'missingHeader',
          })
          return
        }

        const headerPath = firstComment.value.trim()
        if (headerPath !== relativePath)
        {
          // an ordinary note or a directive is not a stale header, so the path
          // goes above it instead of over it
          const isStalePath = PATH_HEADER_PATTERN.test(headerPath)
          context.report({
            node: firstComment,
            messageId: isStalePath ? 'invalidPath' : 'missingHeader',
            data: { expected: relativePath },
            fix(fixer)
            {
              return isStalePath
                ? fixer.replaceText(firstComment, `// ${relativePath}`)
                : fixer.insertTextBefore(firstComment, `// ${relativePath}\n`)
            },
          })
        }

        // check for description on line 2
        const secondComment = comments[1]
        if (
          !secondComment ||
          secondComment.loc.start.line !== 2 ||
          secondComment.type !== 'Line' ||
          secondComment.value.trim() === ''
        )
        {
          context.report({
            loc: { line: 2, column: 0 },
            messageId: 'missingDescription',
          })
        }
      },
    }
  },
}

export default rule
