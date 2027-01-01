
import {
    Copy,
    X,
    Send,
    MessageCircle,
    ShieldCheck,
    Check
} from 'lucide-react';

import { useState } from 'react';

function ShareModal({ post, onClose, onToast }) {
    const [copied, setCopied] = useState(false);

    if (!post) return null;

    const title = post.title || post.category || 'Civic issue';

    const description =
        post.description ||
        post.summary ||
        'View this civic issue on CivicSense.';

    const area =
        post.area ||
        post.location?.address ||
        post.location?.name ||
        'Location not available';

    const imageUrl =
        post.imageUrl ||
        post.image ||
        post.photoUrl ||
        post.imageURL ||
        '';

    const postId = post.id || post._id;

    const shareUrl = postId
        ? `${window.location.origin}/#issue-${postId}`
        : window.location.href;

    const shareText = `${title}\n${description}\nLocation: ${area}`;

    const whatsappText = encodeURIComponent(
        `${shareText}\n${shareUrl}`
    );

    const shareOptions = [
        {
            name: 'WhatsApp',
            icon: MessageCircle,
            className: 'share-whatsapp',
            url: `https://web.whatsapp.com/send?text=${whatsappText}`,
            appUrl: `whatsapp://send?text=${whatsappText}`
        },
        {
            name: 'Telegram',
            icon: Send,
            className: 'share-telegram',
            url: `https://t.me/share/url?url=${encodeURIComponent(
                shareUrl
            )}&text=${encodeURIComponent(shareText)}`
        },
        {
            name: 'Facebook',
            icon: Send,
            className: 'share-facebook',
            url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                shareUrl
            )}`
        },
        {
            name: 'LinkedIn',
            icon: MessageCircle,
            className: 'share-linkedin',
            url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                shareUrl
            )}`
        },
        {
            name: 'X',
            icon: X,
            className: 'share-x',
            url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(
                shareText
            )}&url=${encodeURIComponent(shareUrl)}`
        }
    ];

    async function handleCopyLink() {
        try {
            await navigator.clipboard.writeText(shareUrl);

            setCopied(true);
            onToast?.('Share link copied!');

            setTimeout(() => {
                setCopied(false);
            }, 2000);
        } catch {
            onToast?.('Could not copy the link. Please try again.');
        }
    }

    function handleSocialShare(option) {
        if (option.name === 'WhatsApp') {
            // Try opening the installed WhatsApp app.
            window.location.href = option.appUrl;
            return;
        }

        window.open(
            option.url,
            '_blank',
            'noopener,noreferrer,width=700,height=600'
        );
    }

    function handleWhatsAppWeb() {
        const whatsappOption = shareOptions.find(
            option => option.name === 'WhatsApp'
        );

        if (whatsappOption) {
            window.open(
                whatsappOption.url,
                '_blank',
                'noopener,noreferrer'
            );
        }
    }

    return (
        <div
            className="share-overlay"
            onClick={onClose}
        >
            <div
                className="share-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="share-modal-title"
                onClick={event => event.stopPropagation()}
            >
                {/* Header */}
                <div className="share-modal-header">
                    <div>
                        <h2 id="share-modal-title">
                            Share report
                        </h2>

                        <p>
                            Help your community stay informed.
                        </p>
                    </div>

                    <button
                        type="button"
                        className="share-close-button"
                        onClick={onClose}
                        aria-label="Close share popup"
                    >
                        <X size={21} />
                    </button>
                </div>

                {/* Report preview */}
                <div className="share-report-preview">
                    {imageUrl && (
                        <img
                            src={imageUrl}
                            alt={title}
                            className="share-report-image"
                        />
                    )}

                    <div className="share-report-content">
                        <span className="share-preview-label">
                            CIVICSENSE REPORT
                        </span>

                        <strong>{title}</strong>

                        <p>{description}</p>

                        <span className="share-report-location">
                            {area}
                        </span>
                    </div>
                </div>

                {/* Shareable URL */}
                <div className="share-link-section">
                    <label
                        className="share-link-label"
                        htmlFor="share-report-url"
                    >
                        Shareable link
                    </label>

                    <div className="share-link-row">
                        <input
                            id="share-report-url"
                            className="share-link-input"
                            type="text"
                            readOnly
                            value={shareUrl}
                            onFocus={event => event.target.select()}
                        />

                        <button
                            type="button"
                            className="share-link-copy"
                            onClick={handleCopyLink}
                            aria-label="Copy shareable link"
                        >
                            {copied ? (
                                <Check size={18} />
                            ) : (
                                <Copy size={18} />
                            )}

                            <span>
                                {copied ? 'Copied' : 'Copy'}
                            </span>
                        </button>
                    </div>
                </div>

                {/* Social sharing */}
                <div className="share-social-section">
                    <p className="share-social-heading">
                        Share via
                    </p>

                    <div className="share-social-grid">
                        {shareOptions.map(option => {
                            const Icon = option.icon;

                            return (
                                <button
                                    key={option.name}
                                    type="button"
                                    className="share-social-item"
                                    onClick={() =>
                                        handleSocialShare(option)
                                    }
                                >
                                    <span
                                        className={`share-social-icon ${option.className}`}
                                    >
                                        <Icon size={21} />
                                    </span>

                                    <span className="share-social-name">
                                        {option.name}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    {/* WhatsApp Web fallback */}
                    <button
                        type="button"
                        className="share-whatsapp-web-button"
                        onClick={handleWhatsAppWeb}
                    >
                        <MessageCircle size={18} />
                        Open WhatsApp Web
                    </button>
                </div>

                {/* CivicSense branding */}
                <div className="share-brand">
                    <div className="share-brand-logo">
                        <ShieldCheck size={27} />
                    </div>

                    <span className="share-brand-name">
                        CivicSense
                    </span>

                    <span className="share-brand-tagline">
                        Your community. Your voice.
                    </span>
                </div>
            </div>
        </div>
    );
}

export default ShareModal;
