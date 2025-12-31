import { type ReactNode } from 'react';
import { Head, type RouterConfig } from 'hedhop';
import './index.css';

const routes = [
    { path: '/', page: '@/pages/home' }
];

export const router: RouterConfig = {
    routes,
    debug: true,
};

export const RootLayout = ({ children }: { children: ReactNode }) => {
    return (
        <html lang="en">
            <head>
                <Head />
                <title>Hedhop App</title>
            </head>
            <body>
                <div id="app-root">{children}</div>
            </body>
        </html>
    );
};
