import { defineConfig } from '@hey-api/openapi-ts';

export default defineConfig({
  input: './openapi.json',
  output: './src/generated',
  plugins: [
    {
      name: '@hey-api/typescript',
      enums: { enabled: true, mode: 'javascript', case: 'preserve' },
    },
    { name: 'zod', compatibilityVersion: 3, definitions: true },
  ],
});
