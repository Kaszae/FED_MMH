import type { ReactNode } from 'react';

interface HeaderProps {
    // Only set after login
    firstname?: string;
    // Optional content next to the greeting, e.g. the nav bar
    children?: ReactNode;
}

export default function Header({ firstname, children }: HeaderProps) {
    return (
        <header data-testid="app-header">
            <div className="bg-leaf-ink shadow">
                <div className="mx-auto flex max-w-4xl items-center gap-3 px-4 py-3">
                    <img src="/logo.svg" alt="Zephyr Logo" className="h-10 w-10" />
                    <h1 className="text-2xl text-linen sm:text-3xl">Zephyr</h1>
                </div>
            </div>
            {/* Second row below the bar: greeting on the left, nav bar on the right */}
            {(firstname || children) && (
                <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 px-4 pt-8">
                    {firstname && (
                        <h2 data-testid="greeting" className="text-3xl">
                            Hello, {firstname}!
                        </h2>
                    )}
                    {children}
                </div>
            )}
        </header>
    );
}
