import {
    ArrowRight,
    Camera,
    Crosshair,
    MapPin,
    ShieldAlert,
    Sparkles,
    Upload,
    X
} from 'lucide-react';

function ReportModal({
    report,
    setReport,
    location,
    analyzing,
    onClose,
    onFile,
    onUseGps,
    onSubmit
}) {
    return (
        <div
            className="modal-backdrop"
            onClick={e => {
                if (e.target === e.currentTarget) onClose();
            }}
        >
            <section
                className="report-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="report-title"
            >
                <div className="modal-head">
                    <div>
                        <div className="section-kicker">
                            MAKE YOUR COMMUNITY VISIBLE
                        </div>
                        <h2 id="report-title">Report a civic issue</h2>
                    </div>

                    <button
                        className="close-btn"
                        onClick={onClose}
                        aria-label="Close"
                    >
                        <X size={19} />
                    </button>
                </div>

                <p className="modal-intro">
                    Add a photo and location. Our analysis service
                    will suggest an issue category and severity.
                </p>

                <form onSubmit={onSubmit}>
                    <label className="upload-area">
                        {report.preview ? (
                            <img
                                className="upload-preview"
                                src={report.preview}
                                alt="Selected issue"
                            />
                        ) : (
                            <>
                                <span className="upload-icon">
                                    <Camera size={21} />
                                </span>
                                <b>Choose a photo</b>
                                <span>JPG or PNG · Max 8 MB</span>
                                <span className="upload-cta">
                                    <Upload size={14} />
                                    Browse files
                                </span>
                            </>
                        )}

                        <input
                            type="file"
                            accept="image/png,image/jpeg,image/webp"
                            onChange={e => onFile(e.target.files?.[0])}
                        />
                    </label>

                    <label className="field-label">
                        What’s happening?
                        <span>Optional</span>
                        <textarea
                            value={report.description}
                            onChange={e =>
                                setReport(s => ({
                                    ...s,
                                    description: e.target.value
                                }))
                            }
                            placeholder="Add a little context for your neighbors…"
                            rows="3"
                        />
                    </label>

                    <div className="location-entry">
                        <div>
                            <span className="location-pin">
                                <MapPin size={17} />
                            </span>

                            <div>
                                <b>Issue location</b>
                                <small>
                                    {report.lat && report.lng
                                        ? `${report.lat}, ${report.lng}`
                                        : location}
                                </small>
                            </div>
                        </div>

                        <button type="button" onClick={onUseGps}>
                            <Crosshair size={14} />
                            Use my location
                        </button>
                    </div>

                    <div className="ai-note">
                        <Sparkles size={16} />
                        <span>
                            <b>AI-assisted review</b>
                            <small>
                                Category and severity are suggestions and may
                                need human review.
                            </small>
                        </span>
                    </div>

                    <button
                        className="primary-btn submit-btn"
                        type="submit"
                        disabled={analyzing}
                    >
                        {analyzing ? (
                            <>
                                <span className="spinner" />
                                Analyzing & submitting…
                            </>
                        ) : (
                            <>
                                Submit report
                                <ArrowRight size={16} />
                            </>
                        )}
                    </button>
                </form>

                <div className="modal-foot">
                    <ShieldAlert size={13} />
                    Never include a person’s private information in your report.
                </div>
            </section>
        </div>
    );
}

export default ReportModal;
