import type { ReactNode } from 'react';

export function MiamiTechIntro({ children }: { children?: ReactNode }) {
    return (
        <section className="about-panel-body px-6 py-7">
            <h2 className="max-w-[11ch] text-[30px] font-bold leading-[1.08] tracking-tight text-fg-primary">
                Miami is building.
            </h2>
            <p className="mt-3 max-w-[27ch] text-sm leading-relaxed text-fg-secondary">
                An AI concierge and index for Miami’s tech ecosystem. Explore events, communities, workspaces, investors, accelerators, and more.
            </p>
            {children}
        </section>
    );
}
