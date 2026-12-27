
import { useState } from 'react';

const initialReport = {
    description: '',
    file: null,
    preview: '',
    lat: '',
    lng: '',
    manualLocation: '',
    category: '',
    severity: ''
};

export default function useReport({
    setPosts,
    setToast,
    setShowReport,
    location,
    user
}) {
    const [report, setReport] = useState(initialReport);
    const [analyzing, setAnalyzing] = useState(false);

    const onFile = file => {
        if (!file) return;

        setReport(previous => {
            if (previous.preview?.startsWith('blob:')) {
                URL.revokeObjectURL(previous.preview);
            }

            return {
                ...previous,
                file,
                preview: URL.createObjectURL(file)
            };
        });
    };

    const submit = async event => {
        event.preventDefault();

        if (analyzing) return;

        if (!user) {
            setToast('Please log in before submitting a report.');
            return;
        }

        if (!report.file) {
            setToast('Please upload a photo.');
            return;
        }

        if (!report.category) {
            setToast('Please select a category.');
            return;
        }

        if (!report.description.trim()) {
            setToast('Please describe the issue.');
            return;
        }

        if (!report.lat || !report.lng) {
            setToast('Please select the issue location.');
            return;
        }

        if (!report.severity) {
            setToast('Please select the urgency level.');
            return;
        }

        setAnalyzing(true);

        try {
            const image = await new Promise((resolve, reject) => {
                const reader = new FileReader();

                reader.onload = () => resolve(reader.result);
                reader.onerror = () =>
                    reject(new Error('Unable to read the selected photo.'));

                reader.readAsDataURL(report.file);
            });

            const selectedLocation =
                report.manualLocation?.trim() || location || '';

            const addressParts = selectedLocation
                .split(',')
                .map(part => part.trim())
                .filter(Boolean);

            const created = {
                id: Date.now(),
                title: report.category,
                description: report.description.trim(),

                userId: user.email,
                authorName: user.name,

                image,
                lat: report.lat,
                lng: report.lng,
                location: selectedLocation,
                area: addressParts[0] || 'Unknown location',
                city: addressParts.length > 1
                    ? addressParts[addressParts.length - 2]
                    : addressParts[0] || 'Unknown',
                state: addressParts.length > 2
                    ? addressParts[addressParts.length - 1]
                    : '',

                category: report.category,
                severity: report.severity,
                confidence: 0,
                status: 'Submitted',
                time: 'Just now',
                createdAt: new Date().toISOString(),

                likes: 0,
                comments: 0,
                shares: 0
            };

            setPosts(previous => [created, ...previous]);

            if (report.preview?.startsWith('blob:')) {
                URL.revokeObjectURL(report.preview);
            }

            setReport({ ...initialReport });
            setShowReport(false);

            setToast('Your civic issue report was submitted successfully.');
        } catch (error) {
            console.error('Report submission failed:', error);
            setToast(error.message || 'Could not submit your report.');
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
