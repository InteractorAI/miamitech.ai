import { EventsFeed } from '../../components/EventsFeed';
import { FocusedDirectoryLayout } from '../../components/FocusedDirectoryLayout';

export default function Loading() {
    return (
        <FocusedDirectoryLayout title="Events" loading>
            <EventsFeed loading expanded />
        </FocusedDirectoryLayout>
    );
}
