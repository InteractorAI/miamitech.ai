import type { ReactNode } from 'react';
import Link from 'next/link';
import { FollowMiamiTech } from './FollowMiamiTech';
import { MiamiTechIntro } from './MiamiTechIntro';
import { ThemeToggle } from './ThemeToggle';

export function FocusedDirectoryLayout({
    title,
    loading = false,
    children,
}: {
    title: string;
    loading?: boolean;
    children: ReactNode;
}) {
    return (
        <div className="flex h-full flex-col overflow-hidden">
            <div className={`site-spectrum h-1 shrink-0 bg-gradient-to-r from-accent-pink via-accent-blue to-accent-green ${loading ? 'animate-pulse' : ''}`} />
            <header className="site-header z-10 grid shrink-0 grid-cols-[1fr_auto_1fr] items-center border-b border-bg-border bg-bg-card px-5 py-3">
                <Link
                    href="/"
                    className="justify-self-start text-xs font-medium text-fg-muted transition-colors hover:text-accent-pink focus-visible:ring-2 focus-visible:ring-accent-pink"
                >
                    <span className="min-[900px]:hidden">← Home</span>
                    <span className="hidden text-2xl font-bold tracking-tight text-fg-primary min-[900px]:inline">
                        miamitech<span className="text-accent-pink">.ai</span>
                    </span>
                </Link>
                <h1 className="text-sm font-semibold tracking-tight text-fg-primary">{title}</h1>
                <div className="justify-self-end">
                    <ThemeToggle />
                </div>
            </header>

            <div className="flex min-h-0 flex-1 min-[900px]:grid min-[900px]:grid-cols-[clamp(280px,27vw,360px)_minmax(0,1fr)]">
                <aside
                    aria-label="Explore Miami Tech"
                    className="hidden min-h-0 overflow-y-auto overscroll-contain border-r border-bg-border bg-bg-primary min-[900px]:block"
                >
                    <div className="border-b border-bg-border">
                        <MiamiTechIntro />
                    </div>

                    <div className="border-b border-bg-border">
                        <FollowMiamiTech />
                    </div>
                </aside>

                <main className="min-h-0 min-w-0 flex-1">{children}</main>
            </div>
        </div>
    );
}
