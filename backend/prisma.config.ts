import { defineConfig } from '@prisma/config';

export default defineConfig({
  schema: {
    kind: 'static',
    path: './src/prisma/schema.prisma',
  },
});