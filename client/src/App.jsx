
import { useState, useEffect } from 'react';

import { useAuth } from './Auth/context/AuthContext';

import Navbar from './Component/Navbar';
import StatsGrid from './Component/StatsGrid';
import WeeklyBrief from './Component/WeeklyBrief';
import Toast from './Component/Toast';
import ReportModal from './Component/ReportModel';
import WelcomeSection from './Component/WelcomeSection';
import IssueFeed from './Component/IssueFeed';
import CommunityMap from './Component/CommunityMap';
import PrivacyNote from './Component/PrivacyNote';
import PageFooter from './Component/PageFooter';

import {
    getStats,
    getAllFeedPosts
} from './Utils/IssueHelpers';

import categories from './Data/categories';

import useIssueData from './Hooks/useIssueData';
import useLocation from './Hooks/useLocation';
import useReport from './Hooks/useReport';
import useToast from './Hooks/useToast';
import useVisiblePosts from './Hooks/useVisiblePosts';

import LoginModal from './Auth/components/LoginModel';
import ProfileDashboard from './Component/ProfileDashboard';
import IssueDetail from './Component/IssueDetail';
import ShareModal from './Component/ShareModel';

function App() {
    const { user, logout } = useAuth();

    const { posts, setPosts, like } = useIssueData();

    const [activeTab, setActiveTab] = useState('Trending');
    const [category, setCategory] = useState('All issues');
    const [query, setQuery] = useState('');

    const [showReport, setShowReport] = useState(false);
    const [showLogin, setShowLogin] = useState(false);
    const [showProfile, setShowProfile] = useState(false);
    const [showAllFeed, setShowAllFeed] = useState(false);

    const [pendingSection, setPendingSection] = useState('');
    const [selectedIssue, setSelectedIssue] = useState(null);
    const [sharePost, setSharePost] = useState(null);

    useEffect(() => {
        if (!selectedIssue) return;

        const updatedPost = posts.find(
            post =>
                String(post.id || post._id) ===
                String(selectedIssue.id || selectedIssue._id)
        );

        if (updatedPost) {
            setSelectedIssue(updatedPost);
        }
    }, [posts, selectedIssue]);


    useEffect(() => {
        function openSharedIssue() {
            const hash = window.location.hash;

            if (!hash.startsWith('#issue-')) return;

            const issueId = decodeURIComponent(
                hash.slice('#issue-'.length)
            );

            if (!issueId || posts.length === 0) return;

            const matchedPost = posts.find(
                post =>
                    String(post.id || post._id) === issueId
            );

            if (matchedPost) {
                setSelectedIssue(matchedPost);
                setShowProfile(false);
                setShowAllFeed(false);
            }
        }

        openSharedIssue();

        window.addEventListener('hashchange', openSharedIssue);

        return () => {
            window.removeEventListener(
                'hashchange',
                openSharedIssue
            );
        };
    }, [posts]);


    useEffect(() => {
        if (!showProfile && !showAllFeed && pendingSection) {
            document.getElementById(pendingSection)?.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });

            setPendingSection('');
        }
    }, [showProfile, showAllFeed, pendingSection]);

    const [toast, setToast] = useState('');

    const {
        location,
        pickLocation,
        getGpsCoordinates
    } = useLocation(setToast);

    const {
        report,
        setReport,
        analyzing,
        aiResult,
        analyzeReport,
        onFile,
        submit
    } = useReport({
        setPosts,
        setToast,
        setShowReport,
        location,
        user
    });

    const useGps = () => {
        getGpsCoordinates(coords => {
            setReport(previous => ({
                ...previous,
                ...coords
            }));
        });
    };

    useToast(toast, setToast);

    const handleLike = (postId) => {
        if (!user) {
            setShowLogin(true);
            return;
        }

        like(postId);
    };

    const visiblePosts = useVisiblePosts(
        posts,
        category,
        query,
        activeTab
    );

    const allFeedPosts = getAllFeedPosts(
        posts,
        category,
        query
    );

    const {
        openCount,
        highRisk,
        resolvedCount,
        topCategory
    } = getStats(posts, categories);

    return (
        <div className="app-shell">

            <Navbar
                location={location}
                onPickLocation={pickLocation}
                onToast={setToast}
                onLogin={() => setShowLogin(true)}
                onProfile={() => {
                    setShowAllFeed(false);
                    setShowProfile(true);
                }}
                onLogout={() => {
                    logout();
                    setShowProfile(false);
                    setShowAllFeed(false);
                    setShowLogin(true);
                }}
                onNavigate={section => {
                    setShowProfile(false);
                    setShowAllFeed(false);
                    setPendingSection(section);
                }}
            />

            {selectedIssue ? (
                <IssueDetail
                    post={selectedIssue}
                    onBack={() => {
                        setSelectedIssue(null);

                        if (window.location.hash.startsWith('#issue-')) {
                            window.history.replaceState(
                                null,
                                '',
                                window.location.pathname + window.location.search
                            );
                        }
                    }}
                    onLike={handleLike}
                    onToast={setToast}
                    onShare={setSharePost}
                />
            ) : showProfile ? (
                <main className="page-wrap profile-page-wrap">
                    <ProfileDashboard
                        user={user}
                        posts={posts}
                        setPosts={setPosts}
                        onClose={() => setShowProfile(false)}
                    />
                </main>
            ) : showAllFeed ? (
                <main className="page-wrap all-feed-page">

                    <div className="all-feed-header">
                        <button
                            className="text-button"
                            onClick={() => setShowAllFeed(false)}
                        >
                            ← Back to home
                        </button>

                        <h1>All Civic Issues</h1>

                        <p>
                            Explore public civic issues reported by the community.
                        </p>
                    </div>

                    <IssueFeed
                        visiblePosts={allFeedPosts}
                        activeTab={activeTab}
                        setActiveTab={setActiveTab}
                        query={query}
                        setQuery={setQuery}
                        category={category}
                        setCategory={setCategory}
                        onLike={handleLike}
                        onToast={setToast}
                        isAllFeed={true}
                        onViewIssue={(post) => {
                            setSelectedIssue(post);
                            setShowProfile(false);
                            setShowAllFeed(false);
                        }}
                        onShare={setSharePost}
                    />

                </main>
            ) : (
                <main id="top" className="page-wrap">

                    <WelcomeSection
                        onReport={() => {
                            if (user) {
                                setShowReport(true);
                            } else {
                                setShowLogin(true);
                            }
                        }}
                    />

                    <StatsGrid
                        openCount={openCount}
                        highRisk={highRisk}
                        topCategory={topCategory}
                        resolvedCount={resolvedCount}
                    />

                    <div className="content-grid">

                        <div id="feed">
                            <IssueFeed
                                visiblePosts={visiblePosts}
                                activeTab={activeTab}
                                setActiveTab={setActiveTab}
                                query={query}
                                setQuery={setQuery}
                                category={category}
                                setCategory={setCategory}
                                onLike={handleLike}
                                onToast={setToast}
                                onViewAll={() => setShowAllFeed(true)}
                                onViewIssue={(post) => {
                                    setSelectedIssue(post);
                                    setShowProfile(false);
                                    setShowAllFeed(false);
                                }}
                                onShare={setSharePost}
                            />
                        </div>

                        <aside className="side-column">

                            <div id="map">
                                <CommunityMap
                                    posts={posts}
                                    onPickLocation={pickLocation}
                                    onToast={setToast}
                                />
                            </div>

                            <div id="insights">
                                <WeeklyBrief
                                    topCategory={topCategory}
                                    posts={posts}
                                />
                            </div>

                            <PrivacyNote />

                        </aside>
                    </div>

                    <PageFooter onToast={setToast} />

                </main>
            )}

            {showReport && (
                <ReportModal
                    report={report}
                    setReport={setReport}
                    location={location}
                    analyzing={analyzing}
                    aiResult={aiResult}
                    onAnalyze={analyzeReport}
                    onClose={() => setShowReport(false)}
                    onFile={onFile}
                    onUseGps={useGps}
                    onSubmit={submit}
                />
            )}

            {showLogin && (
                <LoginModal
                    onClose={() => setShowLogin(false)}
                />
            )}

            {/* Common share popup for every page */}
            <ShareModal
                post={sharePost}
                onClose={() => setSharePost(null)}
                onToast={setToast}
            />

            <Toast
                message={toast}
                onClose={() => setToast('')}
            />

        </div>
    );
}

export default App;
