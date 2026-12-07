import { AcceleratorsRegistry } from '../../components/AcceleratorsRegistry';
import { FocusedDirectoryLayout } from '../../components/FocusedDirectoryLayout';

export default function Loading() {
    return (
        <FocusedDirectoryLayout title="Accelerators Index" loading>
            <AcceleratorsRegistry loading expanded />
        </FocusedDirectoryLayout>
    );
}
