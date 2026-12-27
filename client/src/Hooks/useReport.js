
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

const validCategories = [
    'Garbage & Sanitation',
    'Water & Drainage',
    'Roads & Infrastructure',
    'Electricity & Streetlights',
    'Air, Noise & Environment',
    'Public Spaces & Facilities',
    'Traffic & Public Safety',
    'Water Supply & Civic Services',
    'Other'
];

export default function useReport({
    setPosts,
    setToast,
    setShowReport,
    location,
    user
}) {
    const [report, setReport] = useState(initialReport);
    const [analyzing, setAnalyzing] = useState(false);
    const [aiResult, setAiResult] = useState(null);
    const [validationTracker, setValidationTracker] = useState(null);

    // Handle selected photo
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

        setAiResult(null);
        setValidationTracker(null);
    };

    // Send image + description to Gemini backend
    const analyzeReport = async () => {
        if (analyzing) return false;

        if (!report.file) {
            setToast('Please upload a photo first.');
            return false;
        }

        if (!report.description.trim()) {
            setToast('Please describe the civic issue.');
            return false;
        }

        setAnalyzing(true);
        setAiResult(null);

        try {
            const formData = new FormData();

            formData.append('image', report.file);
            formData.append(
                'description',
                report.description.trim()
            );


            const response = await fetch(
                'http://localhost:5000/api/ai/analyze',
                {
                    method: 'POST',
                    body: formData
                }
            );

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(
                    data.message || 'AI analysis failed.'
                );
            }

            const result = data.result;


            if (!result || typeof result !== 'object') {
                throw new Error('Invalid AI analysis response.');
            }


            setAiResult(result);

            const finalDescription =
                result.isCivicIssue === true
                    ? result.improvedDescription?.trim() ||
                    report.description.trim()
                    : report.description.trim();

            setValidationTracker({
                file: report.file,
                description: finalDescription,
                isCivicIssue: result.isCivicIssue,
                result
            });

            if (result.isCivicIssue === true) {
                setReport(previous => ({
                    ...previous,
                    description: finalDescription,
                    category: validCategories.includes(result.category)
                        ? result.category
                        : previous.category,
                    severity: ['Low', 'Medium', 'High'].includes(result.severity)
                        ? result.severity
                        : previous.severity
                }));
            }

            console.log('Gemini analysis:', result);

            return true;


        } catch (error) {
            console.error('AI analysis failed:', error);

            setToast(
                error.message || 'Could not analyze the issue.'
            );

            return false;
        } finally {
            setAnalyzing(false);
        }
    };

    // Submit the reviewed report
    const submit = async event => {
        event.preventDefault();

        if (analyzing) return;

        if (!user) {
            setToast('Please log in before submitting a report.');
            return;
        }

        if (
            !report.file ||
            !report.description.trim() ||
            !report.lat ||
            !report.lng
        ) {
            setToast('Please complete all required report fields.');
            return;
        }

        if (
            !validationTracker ||
            validationTracker.file !== report.file ||
            validationTracker.description !== report.description.trim()
        ) {
            setToast('Please review the current image and description again.');
            return;
        }

        if (validationTracker.isCivicIssue !== true) {
            if (report.preview?.startsWith('blob:')) {
                URL.revokeObjectURL(report.preview);
            }

            setReport(previous => ({
                ...previous,
                file: null,
                preview: '',
                description: '',
                category: '',
                severity: ''
            }));

            setAiResult(null);
            setValidationTracker(null);
            setShowReport(true);

            return 'invalid';
        }

        setAnalyzing(true);

        try {
            const image = await new Promise((resolve, reject) => {
                const reader = new FileReader();

                reader.onload = () => resolve(reader.result);

                reader.onerror = () => reject(
                    new Error('Unable to read the selected photo.')
                );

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

                aiSummary: aiResult?.summary || '',
                aiReason: aiResult?.reason || '',
                aiWarnings: aiResult?.warnings || [],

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
            setAiResult(null);
            setValidationTracker(null);
            setShowReport(false);


            setToast(
                'Your civic issue report was submitted successfully.'
            );
        } catch (error) {
            console.error('Report submission failed:', error);

            setToast(
                error.message || 'Could not submit your report.'
            );
        } finally {
            setAnalyzing(false);
        }
    };

    return {
        report,
        setReport,
        analyzing,
        aiResult,
        analyzeReport,
        onFile,
        submit
    };
}
