
import { useEffect, useState } from 'react';
import {
    ArrowLeft,
    ArrowRight,
    Camera,
    Check,
    Crosshair,
    Droplets,
    ImagePlus,
    Leaf,
    MapPin,
    Search,
    ShieldAlert,
    Sparkles,
    Trash2,
    TrafficCone,
    Trees,
    Upload,
    X,
    Zap,
    MoreHorizontal,
    Waves,
    AlertTriangle
} from 'lucide-react';

const categories = [
    { name: 'Garbage & Sanitation', icon: Trash2 },
    { name: 'Water & Drainage', icon: Droplets },
    { name: 'Roads & Infrastructure', icon: TrafficCone },
    { name: 'Electricity & Streetlights', icon: Zap },
    { name: 'Air, Noise & Environment', icon: Leaf },
    { name: 'Public Spaces & Facilities', icon: Trees },
    { name: 'Traffic & Public Safety', icon: AlertTriangle },
    { name: 'Water Supply & Civic Services', icon: Waves },
    { name: 'Other', icon: MoreHorizontal }
];

const urgencyLevels = [
    { name: 'Low', detail: 'Not urgent' },
    { name: 'Medium', detail: 'Needs attention' },
    { name: 'High', detail: 'Urgent issue' }
];

function ReportModal({
    report,
    setReport,
    location,
    analyzing,
    aiResult,
    onAnalyze,
    onClose,
    onFile,
    onUseGps,
    onSubmit,
    onInvalidReport
}) {
    const [step, setStep] = useState(1);
    const [searchText, setSearchText] = useState('');
    const [suggestions, setSuggestions] = useState([]);
    const [searching, setSearching] = useState(false);
    const [locationMode, setLocationMode] = useState('gps');
    const [locationError, setLocationError] = useState('');
    const [ipLoading, setIpLoading] = useState(false);
    const [formError, setFormError] = useState('');

    const updateReport = (updates) => {
        setReport(previous => ({ ...previous, ...updates }));
    };

    // Search addresses, sectors, roads and landmarks.
    useEffect(() => {
        if (searchText.trim().length < 3) {
            setSuggestions([]);
            setSearching(false);
            return;
        }

        let cancelled = false;

        const timer = setTimeout(async () => {
            setSearching(true);

            try {
                const params = new URLSearchParams({
                    q: searchText.trim(),
                    format: 'jsonv2',
                    addressdetails: '1',
                    limit: '5',
                    countrycodes: 'in'
                });

                const response = await fetch(
                    `https://nominatim.openstreetmap.org/search?${params}`
                );

                if (!response.ok) {
                    throw new Error('Location search is unavailable.');
                }

                const results = await response.json();

                if (!cancelled) {
                    setSuggestions(results);
                }
            } catch {
                if (!cancelled) {
                    setLocationError(
                        'Could not search locations. Try again or use GPS.'
                    );
                }
            } finally {
                if (!cancelled) setSearching(false);
            }
        }, 500);

        return () => {
            cancelled = true;
            clearTimeout(timer);
        };
    }, [searchText]);

    const chooseLocation = (place) => {
        updateReport({
            lat: String(place.lat),
            lng: String(place.lon),
            manualLocation: place.display_name,
        });

        setSearchText(place.display_name);
        setSuggestions([]);
        setLocationError('');
    };

    const detectIpLocation = async () => {
        setIpLoading(true);
        setLocationError('');

        try {
            const response = await fetch('https://ipapi.co/json/');

            if (!response.ok) {
                throw new Error('IP location lookup failed.');
            }

            const data = await response.json();

            if (!data.latitude || !data.longitude) {
                throw new Error('Approximate location was not available.');
            }

            updateReport({
                lat: String(data.latitude),
                lng: String(data.longitude),
                manualLocation: [
                    data.city,
                    data.region,
                    data.country_name
                ].filter(Boolean).join(', '),
            });

            setSearchText(
                [data.city, data.region, data.country_name]
                    .filter(Boolean)
                    .join(', ')
            );

            setLocationMode('ip');
        } catch (error) {
            setLocationError(
                error.message || 'Could not detect approximate location.'
            );
        } finally {
            setIpLoading(false);
        }
    };

    const handleGps = () => {
        setLocationMode('gps');
        setLocationError('');
        onUseGps();
    };

    const handlePhoto = (event) => {
        const file = event.target.files?.[0];

        if (!file) return;

        if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
            setFormError('Please select a JPG, PNG or WebP image.');
            event.target.value = '';
            return;
        }

        if (file.size > 8 * 1024 * 1024) {
            setFormError('Photo size must be 8 MB or less.');
            event.target.value = '';
            return;
        }

        setFormError('');
        onFile(file);
        event.target.value = '';
    };

    const removePhoto = () => {
        updateReport({ file: null, preview: '' });
        setFormError('');
    };

    const continueToReview = async () => {
        setFormError('');

        if (!report.file) {
            setFormError('Please upload a photo of the issue.');
            return;
        }

        if (!report.description?.trim()) {
            setFormError('Please describe the issue.');
            return;
        }

        if (!report.lat || !report.lng) {
            setFormError('Please select or detect the issue location.');
            return;
        }

        if (typeof onAnalyze !== 'function') {
            setFormError('AI analysis is not connected yet.');
            return;
        }
        const success = await onAnalyze();

        if (success) {
            setStep(2);
        } else {
            setFormError('AI analysis failed. Please check and try again.');
        }
    };
    const currentAddress =
        report.manualLocation || location || 'Location not selected';

    const submitReport = async (event) => {
        event.preventDefault();

        const result = await onSubmit(event);

        if (result === 'invalid') {
            setStep(1);
            setFormError(
                'This is not a civic issue. Please upload a relevant image and try again.'
            );
        }
    };

    return (
        <div
            className="modal-backdrop"
            onClick={event => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <section
                className="report-modal report-modal-enhanced"
                role="dialog"
                aria-modal="true"
                aria-labelledby="report-title"
            >
                <div className="modal-head">
                    <div>
                        <div className="section-kicker">
                            CIVICSENSE · REPORT & IMPROVE
                        </div>

                        <h2 id="report-title">
                            {step === 1 ? 'Report a civic issue' : 'Review your report'}
                        </h2>

                        <p className="modal-intro">
                            {step === 1
                                ? 'Share the details so your community can take action.'
                                : 'Check the information before submitting.'}
                        </p>
                    </div>

                    <button
                        type="button"
                        className="close-btn"
                        onClick={onClose}
                        aria-label="Close report form"
                        disabled={analyzing}
                    >
                        <X size={19} />
                    </button>
                </div>

                <div className="report-progress">
                    <span className={step === 1 ? 'progress-active' : 'progress-done'}>
                        {step > 1 ? <Check size={14} /> : '1'} Details
                    </span>
                    <div className="progress-track">
                        <div style={{ width: step === 1 ? '50%' : '100%' }} />
                    </div>
                    <span className={step === 2 ? 'progress-active' : ''}>
                        2 Review
                    </span>
                </div>

                {step === 1 ? (
                    <div className="report-form-content">
                        <div className="report-field">
                            <label className="report-section-title">
                                <span>1</span> Upload a photo <b>*</b>
                            </label>

                            <div className="photo-upload-box">
                                {report.preview ? (
                                    <div className="photo-preview-wrap">
                                        <img
                                            src={report.preview}
                                            alt="Preview of the reported issue"
                                            className="upload-preview"
                                        />

                                        <button
                                            type="button"
                                            className="photo-remove-btn"
                                            onClick={removePhoto}
                                            aria-label="Remove photo"
                                        >
                                            <X size={16} />
                                        </button>

                                        <label className="change-photo-btn">
                                            <Upload size={15} />
                                            Change photo
                                            <input
                                                type="file"
                                                accept="image/png,image/jpeg,image/webp"
                                                onChange={handlePhoto}
                                            />
                                        </label>
                                    </div>
                                ) : (
                                    <label className="photo-upload-prompt">
                                        <span className="upload-icon">
                                            <ImagePlus size={25} />
                                        </span>
                                        <strong>Add a photo of the issue</strong>
                                        <span>JPG, PNG or WebP · Maximum 8 MB</span>
                                        <span className="upload-cta">
                                            <Camera size={15} /> Browse files
                                        </span>
                                        <input
                                            type="file"
                                            accept="image/png,image/jpeg,image/webp"
                                            onChange={handlePhoto}
                                        />
                                    </label>
                                )}
                            </div>
                        </div>

                        <div className="report-field">
                            <label className="report-section-title">
                                <span>2</span> Issue category <b>*</b>
                            </label>

                            <div className="report-category-grid">
                                {categories.map(({ name, icon: Icon }) => (
                                    <button
                                        key={name}
                                        type="button"
                                        className={`report-category-card ${report.category === name ? 'selected' : ''
                                            }`}
                                        onClick={() => updateReport({ category: name })}
                                        aria-pressed={report.category === name}
                                    >
                                        <Icon size={21} />
                                        <span>{name}</span>
                                        {report.category === name && (
                                            <Check size={15} className="category-check" />
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="report-field">
                            <label htmlFor="issue-description" className="report-section-title">
                                <span>3</span> Describe the issue <b>*</b>
                            </label>

                            <textarea
                                id="issue-description"
                                className="report-description-input"
                                value={report.description}
                                onChange={event =>
                                    updateReport({ description: event.target.value })
                                }
                                placeholder="What happened? Mention the nearby landmark and how the issue affects people."
                                maxLength={500}
                                rows={4}
                                required
                            />

                            <div className="character-count">
                                {report.description?.length || 0}/500 characters
                            </div>
                        </div>

                        <div className="report-field">
                            <label className="report-section-title">
                                <span>4</span> Issue location <b>*</b>
                            </label>

                            <div className="location-mode-buttons">
                                <button
                                    type="button"
                                    className={locationMode === 'gps' ? 'active' : ''}
                                    onClick={handleGps}
                                >
                                    <Crosshair size={16} /> Use GPS
                                </button>

                                <button
                                    type="button"
                                    className={locationMode === 'manual' ? 'active' : ''}
                                    onClick={() => {
                                        setLocationMode('manual');
                                        setLocationError('');
                                    }}
                                >
                                    <Search size={16} /> Search manually
                                </button>

                                <button
                                    type="button"
                                    className={locationMode === 'ip' ? 'active' : ''}
                                    onClick={detectIpLocation}
                                    disabled={ipLoading}
                                >
                                    <MapPin size={16} />
                                    {ipLoading ? 'Detecting…' : 'Use IP'}
                                </button>
                            </div>

                            <div className="manual-location-search">
                                <Search size={17} />

                                <input
                                    type="text"
                                    value={searchText}
                                    onFocus={() => setLocationMode('manual')}
                                    onChange={event => {
                                        setSearchText(event.target.value);
                                        setLocationMode('manual');
                                        setLocationError('');
                                    }}
                                    placeholder="Search sector, area, road or landmark"
                                    aria-label="Search issue location"
                                />

                                {searching && (
                                    <span className="location-search-loading">
                                        Searching…
                                    </span>
                                )}
                            </div>

                            {suggestions.length > 0 && (
                                <div className="location-suggestions">
                                    {suggestions.map(place => (
                                        <button
                                            type="button"
                                            key={place.place_id}
                                            onClick={() => chooseLocation(place)}
                                        >
                                            <MapPin size={17} />
                                            <span>{place.display_name}</span>
                                        </button>
                                    ))}
                                </div>
                            )}

                            {locationError && (
                                <p className="report-error" role="alert">
                                    {locationError}
                                </p>
                            )}

                            <div className="selected-location-card">
                                <MapPin size={20} />
                                <div>
                                    <strong>
                                        {report.lat && report.lng
                                            ? 'Location selected'
                                            : 'Select a location'}
                                    </strong>
                                    <p>{currentAddress}</p>
                                    {report.lat && report.lng && (
                                        <small>
                                            {report.lat}, {report.lng}
                                        </small>
                                    )}
                                </div>
                            </div>

                            <p className="location-help">
                                IP-based location may be approximate. Search and
                                select the actual issue location before continuing.
                            </p>
                        </div>

                        <div className="report-field">
                            <label className="report-section-title">
                                <span>5</span> How urgent is it? <b>*</b>
                            </label>

                            <div className="urgency-grid">
                                {urgencyLevels.map(level => (
                                    <button
                                        type="button"
                                        key={level.name}
                                        className={`urgency-card urgency-${level.name.toLowerCase()} ${report.severity === level.name ? 'selected' : ''
                                            }`}
                                        onClick={() => updateReport({ severity: level.name })}
                                        aria-pressed={report.severity === level.name}
                                    >
                                        <strong>{level.name}</strong>
                                        <small>{level.detail}</small>
                                    </button>
                                ))}
                            </div>
                            <p className="location-help">
                                Choose urgency based on the impact. Immediate danger
                                should also be reported to the relevant emergency service.
                            </p>
                        </div>

                        {formError && (
                            <p className="report-error" role="alert">{formError}</p>
                        )}

                        <div className="ai-note">
                            <Sparkles size={17} />
                            <span>
                                <strong>AI-assisted civic reporting</strong>
                                <small>
                                    Category and urgency can be reviewed later.
                                    Please avoid uploading private or sensitive information.
                                </small>
                            </span>
                        </div>


                        <button
                            type="button"
                            className="primary-btn submit-btn"
                            onClick={continueToReview}
                            disabled={analyzing}
                        >
                            {analyzing ? (
                                <>
                                    <span className="loading-spinner"></span>
                                    Analyzing image and description...
                                </>
                            ) : (
                                <>
                                    Review report <ArrowRight size={17} />
                                </>
                            )}
                        </button>

                    </div>
                ) : (
                    <form className="report-review-content" onSubmit={submitReport}>
                        {report.preview && (
                            <img
                                src={report.preview}
                                alt="Issue preview"
                                className="review-photo"
                            />
                        )}
                        {aiResult && (
                            <div className="ai-note">
                                <Sparkles size={17} />

                                <span>
                                    <strong>Gemini AI Analysis</strong>

                                    <small>
                                        Summary: {aiResult.summary}
                                    </small>

                                    <small>
                                        Suggested category: {aiResult.category}
                                    </small>

                                    <small>
                                        Severity: {aiResult.severity}
                                    </small>

                                    {aiResult.reason && (
                                        <small>
                                            Reason: {aiResult.reason}
                                        </small>
                                    )}

                                    {Array.isArray(aiResult.warnings) &&
                                        aiResult.warnings.length > 0 && (
                                            <small>
                                                Warnings: {aiResult.warnings.join(', ')}
                                            </small>
                                        )}
                                </span>
                            </div>
                        )}

                        <div className="review-row">
                            <strong>Category</strong>
                            <span>{report.category}</span>
                        </div>


                        <div className="review-row review-description-row">
                            <label htmlFor="review-description">
                                <strong>Issue Description</strong>
                            </label>

                            <textarea
                                id="review-description"
                                className="report-description-input"
                                value={report.description}
                                onChange={event =>
                                    updateReport({
                                        description: event.target.value
                                    })
                                }
                                placeholder="Edit the improved issue description..."
                                maxLength={500}
                                rows={4}
                                required
                            />

                            <div className="character-count">
                                {report.description?.length || 0}/500 characters
                            </div>
                        </div>


                        <div className="review-row">
                            <strong>Location</strong>
                            <span>{currentAddress}</span>
                        </div>

                        <div className="review-row">
                            <strong>Urgency</strong>
                            <span>{report.severity}</span>
                        </div>

                        <div className="ai-note">
                            <ShieldAlert size={17} />
                            <span>
                                <strong>Before submitting</strong>
                                <small>
                                    Make sure the photo, location and description
                                    accurately represent the issue.
                                </small>
                            </span>
                        </div>

                        {formError && (
                            <p className="report-error" role="alert">{formError}</p>
                        )}

                        <div className="report-review-actions">
                            <button
                                type="button"
                                className="secondary-btn"
                                onClick={() => setStep(1)}
                                disabled={analyzing}
                            >
                                <ArrowLeft size={16} /> Edit details
                            </button>

                            <button
                                type="submit"
                                className="primary-btn submit-btn"
                                disabled={analyzing}
                            >
                                {analyzing ? (
                                    'Submitting report, please wait...'
                                ) : (
                                    <>
                                        Submit report <ArrowRight size={17} />
                                    </>
                                )}
                            </button>
                        </div>

                    </form>
                )}

                <div className="modal-foot">
                    <ShieldAlert size={14} />
                    Never include a person’s private information in your report.
                </div>
            </section>
        </div>
    );
}

export default ReportModal;
