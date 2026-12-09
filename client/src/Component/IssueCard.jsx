import {
    ArrowRight,
    Heart,
    MapPin,
    MessageCircle,
    Share2,
    TrendingUp
} from 'lucide-react';

const severityClass = (value) =>
    value.toLowerCase().replace(' ', '-');

function IssueCard({
    post,
    index,
    activeTab,
    onLike,
    onToast,
    onViewIssue
}) {
    return (
        <article className="issue-card">
            <div className="issue-photo">
                <img
                    src={post.image}
                    alt="Community submitted civic issue"
                />

                <span
                    className={`severity severity-${severityClass(
                        post.severity
                    )}`}
                >
                    {post.severity}
                </span>

                {index === 0 && activeTab === 'Trending' && (
                    <span className="trending-tag">
                        <TrendingUp size={12} />
                        TRENDING
                    </span>
                )}
            </div>

            <div className="issue-copy">
                <div className="issue-meta">
                    <span className="category-label">
                        {post.category}
                    </span>
                    <span className="meta-dot">·</span>
                    <span>{post.time}</span>
                </div>

                <h3>{post.title}</h3>

                <p className="issue-description">
                    {post.description}
                </p>

                <div className="issue-location">
                    <MapPin size={14} />
                    <span>{post.area}, {post.city}</span>

                    <span
                        className={
                            'status ' +
                            (post.status === 'Resolved' ? 'resolved' : '')
                        }
                    >
                        {post.status}
                    </span>
                </div>

                <div className="issue-footer">
                    <div className="engagement">
                        <button onClick={() => onLike(post.id)}>
                            <Heart size={16} />
                            <span>{post.likes}</span>
                        </button>

                        <button
                            onClick={() =>
                                onToast(
                                    'Comments are ready to connect to your account.'
                                )
                            }
                        >
                            <MessageCircle size={16} />
                            <span>{post.comments}</span>
                        </button>

                        <button
                            onClick={() => {
                                navigator.clipboard?.writeText(
                                    window.location.href + '#' + post.id
                                );
                                onToast('Issue link copied.');
                            }}
                        >
                            <Share2 size={15} />
                            <span>{post.shares}</span>
                        </button>
                    </div>

                    <button
                        className="view-issue"
                        onClick={() => onViewIssue(post)}
                    >
                        View issue
                        <ArrowRight size={14} />
                    </button>
                </div>
            </div>
        </article>
    );
}

export default IssueCard;
