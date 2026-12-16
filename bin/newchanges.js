#!/usr/bin/env node

import { dirname } from 'path'
import { fileURLToPath } from 'url'
import { runAndReplaceLink, reportError } from 'link-bin-executable'

const __dirname = dirname(fileURLToPath(import.meta.url))

try {
  await runAndReplaceLink({ name: 'newchanges', scriptDirectory: __dirname })
} catch (err) {
  reportError(err)
}
