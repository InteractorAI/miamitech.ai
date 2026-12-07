'use client';
import { track } from '@vercel/analytics';
import { askInteractor } from '../lib/interactor';
import { MiamiTechIntro } from './MiamiTechIntro';

export function SysInfo() {
    const handleLearnMore = () => {
        track('learn_more_clicked');
        window.dispatchEvent(new CustomEvent('open-about-modal', { detail: { tab: 'about' } }));
    };

    const handleContribute = () => {
        track('contribute_clicked');
        askInteractor('How can I contribute to miamitech.ai?');
    };

    return (
        <MiamiTechIntro>
            <div className="mt-5 flex max-w-xs gap-2">
                <button
                    onClick={handleLearnMore}
                    className="flex-1 rounded-md border border-bg-border bg-bg-card/80 py-2 text-[11px] font-medium text-fg-secondary transition-colors hover:bg-bg-hover hover:text-accent-pink focus-visible:ring-2 focus-visible:ring-accent-pink"
                >
                    Learn More
                </button>
                <button
                    onClick={handleContribute}
                    className="flex-1 rounded-md border border-bg-border bg-bg-card/80 py-2 text-[11px] font-medium text-fg-secondary transition-colors hover:bg-bg-hover hover:text-accent-pink focus-visible:ring-2 focus-visible:ring-accent-pink"
                >
                    Contribute
                </button>
            </div>
        </MiamiTechIntro>
    );
}
