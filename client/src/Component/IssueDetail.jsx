import { ArrowLeft, MapPin, Heart, MessageCircle, Share2 } from 'lucide-react';

function IssueDetail({ post, onBack, onLike, onToast }) {
    if (!post) return null;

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
                            <Heart size={17} />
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
                            onClick={() =>
                                onToast('Share feature will be available soon.')
                            }
                            className="detail-action-button"
                        >
                            <Share2 size={17} />
                            Share
                        </button>
                    </div>
                </div>
            </article>
        </main>
    );
}

export default IssueDetail;