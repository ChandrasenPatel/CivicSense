import { Plus } from 'lucide-react';

function WelcomeSection({ onReport }) {
    return (
        <section className="welcome-row">
            <div>
                <div className="eyebrow">
                    <span className="live-dot" />
                    YOUR NEIGHBORHOOD, IN FOCUS
                </div>

                <h1>
                    Good morning, Dear <span>✳</span>
                </h1>

                <p className="welcome-sub">
                    Small reports can make a big difference. Here’s what’s happening around you.
                </p>
            </div>

            <button
                className="primary-btn"
                onClick={onReport}
            >
                <Plus size={18} />
                Report an issue
            </button>
        </section>
    );
}

export default WelcomeSection;
