import { useState } from 'react';
import {
    ArrowLeft,
    MapPin,
    Heart,
    MessageCircle,
    Share2,
    X,
    Download
} from 'lucide-react';

function IssueDetail({ post, onBack, onLike, onToast, onShare }) {

    if (!post) return null;
    const [imageOpen, setImageOpen] = useState(false);
    const title = post.title || post.category || 'Civic Issue';
    const description = post.description || 'No detailed description available.';
    const area = post.area || post.location || post.city || 'Location unavailable';
    const severity = post.severity || 'Not specified';
    const status = post.status || 'Open';


    return (
        <main className="page-wrap issue-detail-page">
            <button className="text-button" onClick={onBack}>
                <ArrowLeft size={17} />
                Back to issues
            </button>

            <article className="issue-detail-card">

                {post.image && (
                    <img
                        className="issue-detail-image"
                        src={post.image}
                        alt={title}
                        onClick={() => setImageOpen(true)}
                        style={{ cursor: 'zoom-in' }}
                    />
                )}


                <div className="issue-detail-content">
                    <div className="issue-detail-badges">
                        <span className="issue-detail-badge">
                            {post.category || 'General'}
                        </span>

                        <span className="issue-detail-badge">
                            {severity} severity
                        </span>

                        <span className="issue-detail-badge">
                            {status}
                        </span>
                    </div>

                    <h1>{title}</h1>

                    <p className="issue-detail-location">
                        <MapPin size={17} />
                        {area}
                    </p>

                    <h3>Issue Description</h3>
                    <p className="issue-detail-description">
                        {description}
                    </p>

                    {post.confidence != null && (
                        <div className="issue-detail-info">
                            <strong>AI Classification Confidence</strong>
                            <span>
                                {Math.round(Number(post.confidence) * 100)}%
                            </span>
                        </div>
                    )}

                    {post.createdAt && (
                        <div className="issue-detail-info">
                            <strong>Reported on</strong>
                            <span>
                                {new Date(post.createdAt).toLocaleDateString()}
                            </span>
                        </div>
                    )}

                    <div className="issue-detail-actions">
                        <button
                            onClick={() => onLike(post.id)}
                            className="detail-action-button"
                        >

                            <Heart
                                size={17}
                                color={post.liked ? '#ef4444' : 'currentColor'}
                                fill={post.liked ? '#ef4444' : 'none'}
                            />

                            {post.likes ?? 0} Likes
                        </button>

                        <button
                            onClick={() =>
                                onToast('Comments feature will be available soon.')
                            }
                            className="detail-action-button"
                        >
                            <MessageCircle size={17} />
                            {post.comments ?? 0} Comments
                        </button>


                        <button
                            onClick={() => onShare(post)}
                            className="detail-action-button"
                        >
                            <Share2 size={17} />
                            Share
                        </button>

                    </div>
                </div>

            </article>

            {imageOpen && post.image && (
                <div
                    className="image-lightbox"
                    onClick={() => setImageOpen(false)}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Full size civic issue image"
                >
                    <button
                        type="button"
                        className="lightbox-close"
                        onClick={() => setImageOpen(false)}
                        aria-label="Close image"
                    >
                        <X size={24} />
                    </button>


                    <a
                        className="lightbox-download"
                        href={`http://localhost:5000/api/reports/${post.id || post._id}/download`}
                        onClick={event => event.stopPropagation()}
                    >
                        <Download size={18} />
                        Download
                    </a>


                    <img
                        src={post.image}
                        alt={title}
                        className="lightbox-image"
                        onClick={event => event.stopPropagation()}
                    />
                </div>
            )}


        </main>

    );
}

export default IssueDetail;