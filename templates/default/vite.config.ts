import { defineConfig } from 'vite';
import { hedhop } from 'hedhop/vite';
import path from 'path';

export default defineConfig({
    plugins: [hedhop()],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, 'src'),
        }
    }
});
