import { useState } from 'react';

export default function useReport({
    setPosts,
    setToast,
    setShowReport,
    location,
    user
}) {
    const [report, setReport] = useState({
        description: '',
        file: null,
        preview: '',
        lat: '',
        lng: ''
    });

    const [analyzing, setAnalyzing] = useState(false);

    const onFile = file => {
        if (!file) return;

        setReport(s => ({
            ...s,
            file,
            preview: URL.createObjectURL(file)
        }));
    };

    const submit = async e => {
        e.preventDefault();

        if (!report.file) {
            return setToast('Add a photo to continue.');
        }

        if (!report.lat || !report.lng) {
            return setToast(
                'Add a location so the community can find this issue.'
            );
        }

        setAnalyzing(true);

        try {
            const base64 = await new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = () => resolve(reader.result);
                reader.onerror = reject;
                reader.readAsDataURL(report.file);
            });

            const created = {
                id: Date.now(),
                title: report.description || 'Civic issue reported',
                description: report.description,
                userId: user?.email || null,
                authorName: user?.name || 'Guest',
                image: base64,
                lat: report.lat,
                lng: report.lng,
                area: location.split(',')[0],
                city: location.split(',')[0],
                state: location.split(',').slice(1).join(',').trim()
                    || 'Uttar Pradesh',
                category: 'Other',
                severity: 'Medium',
                confidence: 0,
                status: 'Submitted',
                time: 'Just now',
                likes: 0,
                comments: 0,
                shares: 0
            };

            setPosts(p => [created, ...p]);
            setShowReport(false);
            setReport({
                description: '',
                file: null,
                preview: '',
                lat: '',
                lng: ''
            });
            setToast('Issue submitted. CivicSense analysis is ready.');
        } catch (err) {
            setToast(`${err.message} Is the API server running?`);
        } finally {
            setAnalyzing(false);
        }
    };

    return {
        report,
        setReport,
        analyzing,
        onFile,
        submit
    };
}
