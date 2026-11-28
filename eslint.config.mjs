import { defineConfig, globalIgnores } from 'eslint/config';
import next from 'eslint-config-next/core-web-vitals';
import ts from 'eslint-config-next/typescript';
import tseslint from 'typescript-eslint';
export default defineConfig([
 ...next, ...ts,
 ...tseslint.configs.recommendedTypeChecked.map(config=>({...config,files:['**/*.ts','**/*.tsx']})),
 {files:['**/*.ts','**/*.tsx'],languageOptions:{parserOptions:{projectService:true,tsconfigRootDir:import.meta.dirname}},rules:{'@typescript-eslint/no-explicit-any':'error','@typescript-eslint/no-non-null-assertion':'error','@typescript-eslint/no-floating-promises':'error'}},
 {rules:{'@next/next/no-img-element':'off'}},
 globalIgnores(['.next/**','.vercel/**','out/**','test-results/**','playwright-report/**','screenshots/**','public/**','next-env.d.ts'])
]);
