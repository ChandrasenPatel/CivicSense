
import { Plus } from 'lucide-react';
import { useAuth } from '../Auth/context/AuthContext';

function WelcomeSection({ onReport }) {
    const { user } = useAuth();

    const currentHour = new Date().getHours();

    let greeting;

    if (currentHour >= 5 && currentHour < 12) {
        greeting = 'Good morning';
    } else if (currentHour >= 12 && currentHour < 17) {
        greeting = 'Good afternoon';
    } else if (currentHour >= 17 && currentHour < 21) {
        greeting = 'Good evening';
    } else {
        greeting = 'Good night';
    }

    return (
        <section className="welcome-row">
            <div>
                <div className="eyebrow">
                    <span className="live-dot" />
                    YOUR NEIGHBORHOOD, IN FOCUS
                </div>

                <h1>
                    {greeting},{' '}
                    <span>
                        {user?.name || 'Dear'} ✳
                    </span>
                </h1>

                <p className="welcome-sub">
                    Small reports can make a big difference.
                    Here’s what’s happening around you.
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
