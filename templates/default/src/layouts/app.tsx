import { Link, type LayoutProps } from 'hedhop';

export default function AppLayout({ children }: LayoutProps) {
    return (
        <>
            <header className="site-header">
                <Link href="/">Hedhop App</Link>
                <nav>
                    <Link href="/">Home</Link>
                    <Link href="/about">About</Link>
                </nav>
            </header>
            {children}
        </>
    );
}
