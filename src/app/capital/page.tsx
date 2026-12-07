import { CapitalIndex } from '../../components/CapitalIndex';
import { FocusedDirectoryLayout } from '../../components/FocusedDirectoryLayout';
import { SHEET_CONFIG, mappers, parseSheetCSV } from '../../lib/googleSheets';

export const metadata = {
    title: 'Miami Tech Capital & Investors — MiamiTech.ai',
    description: 'A comprehensive index of venture capital, seed funds, and angel investors in the Miami tech ecosystem.',
    openGraph: {
        title: 'Miami Tech Capital & Investors — MiamiTech.ai',
        description: 'A comprehensive index of venture capital, seed funds, and angel investors in the Miami tech ecosystem.',
        url: 'https://miamitech.ai/capital',
        images: ['/og-image.png'],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Miami Tech Capital & Investors — MiamiTech.ai',
        description: 'A comprehensive index of venture capital, seed funds, and angel investors in the Miami tech ecosystem.',
        images: ['/og-image.png'],
    },
};

async function fetchCapitalData() {
    try {
        const url = `${SHEET_CONFIG.BASE_URL}&gid=${SHEET_CONFIG.TABS.VCs}`;
        const res = await fetch(url, { next: { revalidate: 60 } });
        const text = await res.text();
        return parseSheetCSV(text, mappers.capital, 4);
    } catch (e) {
        console.error('Failed to fetch capital data', e);
        return [];
    }
}

export default async function CapitalFocused() {
    const data = await fetchCapitalData();

    return (
        <FocusedDirectoryLayout title="Capital Index">
            <CapitalIndex data={data} loading={false} expanded />
        </FocusedDirectoryLayout>
    );
}
