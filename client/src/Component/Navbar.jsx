import {
    Bell,
    ChevronDown,
    Leaf,
    MapPin
} from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../Auth/context/AuthContext';

function Navbar({ location, onPickLocation, onToast, onLogin, onProfile, onLogout, onNavigate }) {

    const { user } = useAuth();
    const [showAccountMenu, setShowAccountMenu] = useState(false);
    const [activeNav, setActiveNav] = useState('feed');

    return (
        <header className="topbar">
            <a className="brand" href="#top">
                <span className="brand-mark">
                    <Leaf size={20} />
                </span>

                <span>
                    Civic
                    <span className="brand-accent">Sense</span>
                    <small>ISSUE INTELLIGENCE</small>
                </span>
            </a>

            <nav className="main-nav">
                <a
                    className={activeNav === 'feed' ? 'nav-active' : ''}
                    href="#feed"
                    onClick={(event) => {
                        event.preventDefault();
                        onNavigate('feed');
                        setActiveNav('feed');
                    }}
                >
                    Explore
                </a>

                <a
                    className={activeNav === 'insights' ? 'nav-active' : ''}
                    href="#insights"
                    onClick={(event) => {
                        event.preventDefault();
                        onNavigate('insights');
                        setActiveNav('insights');
                    }}
                >
                    Insights
                </a>

                <a
                    className={activeNav === 'map' ? 'nav-active' : ''}
                    href="#map"
                    onClick={(event) => {
                        event.preventDefault();
                        onNavigate('map');
                        setActiveNav('map');
                    }}
                >
                    Community map
                </a>
            </nav>

            <div className="top-actions">
                <button
                    className="location-pill"
                    onClick={onPickLocation}
                >
                    <MapPin size={15} />
                    <span>{location}</span>
                    <ChevronDown size={14} />
                </button>

                <button
                    className="icon-button"
                    title="Notifications"
                    onClick={() => onToast('You’re all caught up.')}
                >
                    <Bell size={18} />
                    <i />
                </button>

                <div className="account-menu-wrapper">
                    <button
                        className="avatar"
                        title={user ? 'Your account' : 'Log in'}
                        onClick={() => {
                            if (user) {
                                setShowAccountMenu(prev => !prev);
                            } else {
                                onLogin();
                            }
                        }}
                    >
                        {user?.name
                            ? user.name
                                .split(' ')
                                .map(part => part[0])
                                .join('')
                                .slice(0, 2)
                                .toUpperCase()
                            : user
                                ? 'U'
                                : (
                                    <img
                                        src="/profile.jpg"
                                        alt="CivicSense"
                                        style={{
                                            width: '100%',
                                            height: '100%',
                                            objectFit: 'contain',
                                            display: 'block',
                                            borderRadius: '50%'
                                        }}
                                    />
                                )
                        }
                    </button>

                    {user && showAccountMenu && (
                        <div className="account-dropdown">
                            <button
                                onClick={() => {
                                    setShowAccountMenu(false);
                                    onProfile();
                                }}
                            >
                                My Profile
                            </button>

                            <button
                                onClick={() => {
                                    setShowAccountMenu(false);
                                    onLogout();
                                }}
                            >
                                Logout
                            </button>
                        </div>
                    )}
                </div>

            </div>
        </header>
    );
}

export default Navbar;
