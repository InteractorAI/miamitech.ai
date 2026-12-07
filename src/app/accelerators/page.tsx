import { AcceleratorsRegistry } from '../../components/AcceleratorsRegistry';
import { FocusedDirectoryLayout } from '../../components/FocusedDirectoryLayout';
import { SHEET_CONFIG, mappers, parseSheetCSV } from '../../lib/googleSheets';

export const metadata = {
    title: 'Miami Tech Accelerators & Incubators — MiamiTech.ai',
    description: 'A directory of tech accelerators, incubators, and startup programs in the Miami ecosystem.',
    openGraph: {
        title: 'Miami Tech Accelerators & Incubators — MiamiTech.ai',
        description: 'A directory of tech accelerators, incubators, and startup programs in the Miami ecosystem.',
        url: 'https://miamitech.ai/accelerators',
        images: ['/og-image.png'],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Miami Tech Accelerators & Incubators — MiamiTech.ai',
        description: 'A directory of tech accelerators, incubators, and startup programs in the Miami ecosystem.',
        images: ['/og-image.png'],
    },
};

async function fetchAcceleratorsData() {
    try {
        const url = `${SHEET_CONFIG.BASE_URL}&gid=${SHEET_CONFIG.TABS.Accelerators}`;
        const res = await fetch(url, { next: { revalidate: 60 } });
        const text = await res.text();
        return parseSheetCSV(text, mappers.accelerators, 1);
    } catch (e) {
        console.error('Failed to fetch accelerators data', e);
        return [];
    }
}

export default async function AcceleratorsFocused() {
    const data = await fetchAcceleratorsData();

    return (
        <FocusedDirectoryLayout title="Accelerators Index">
            <AcceleratorsRegistry initialData={data} loading={false} expanded />
        </FocusedDirectoryLayout>
    );
}
