import { CapitalIndex } from '../../components/CapitalIndex';
import { FocusedDirectoryLayout } from '../../components/FocusedDirectoryLayout';

export default function Loading() {
    return (
        <FocusedDirectoryLayout title="Capital Index" loading>
            <CapitalIndex data={[]} loading expanded />
        </FocusedDirectoryLayout>
    );
}
