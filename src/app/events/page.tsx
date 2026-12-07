import { notFound } from 'next/navigation';
import { EventsFeed } from '../../components/EventsFeed';
import { FocusedDirectoryLayout } from '../../components/FocusedDirectoryLayout';
import { getUpcomingEvents } from '../../lib/events/query';
import { areEventsEnabled } from '../../lib/featureFlags';

export const dynamic = 'force-dynamic';

export const metadata = {
    title: 'Miami Tech Events — MiamiTech.ai',
    description: 'Upcoming tech, startup, AI, and community events across the Miami ecosystem.',
    openGraph: {
        title: 'Miami Tech Events — MiamiTech.ai',
        description: 'Upcoming tech, startup, AI, and community events across the Miami ecosystem.',
        url: 'https://miamitech.ai/events',
        images: ['/og-image.png'],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Miami Tech Events — MiamiTech.ai',
        description: 'Upcoming tech, startup, AI, and community events across the Miami ecosystem.',
        images: ['/og-image.png'],
    },
};

export default async function EventsFocused() {
    if (!areEventsEnabled()) notFound();

    const events = await getUpcomingEvents(80);

    return (
        <FocusedDirectoryLayout title="Events">
            <EventsFeed events={events} expanded />
        </FocusedDirectoryLayout>
    );
}
