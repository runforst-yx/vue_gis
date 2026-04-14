import eslint from '@eslint/js'
import prettier from 'eslint-config-prettier'
import pluginVue from 'eslint-plugin-vue'
import globals from 'globals'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import tseslint from 'typescript-eslint'

const autoImportPath = fileURLToPath(new URL('./.eslintrc-auto-import.json', import.meta.url))
let autoImportGlobals = {}
try {
  const raw = readFileSync(autoImportPath, 'utf8')
  autoImportGlobals = JSON.parse(raw).globals ?? {}
} catch {
  // 首次安装尚未运行 dev/build 时可能不存在该文件
}

export default tseslint.config(
  { ignores: ['dist', 'node_modules', '**/auto-imports.d.ts', '**/components.d.ts'] },
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  ...pluginVue.configs['flat/recommended'],
  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...autoImportGlobals,
      },
    },
  },
  {
    files: ['**/*.vue'],
    languageOptions: {
      parserOptions: {
        parser: tseslint.parser,
        extraFileExtensions: ['.vue'],
      },
    },
  },
  prettier,
)
