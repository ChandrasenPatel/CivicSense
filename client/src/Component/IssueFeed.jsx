import { useState } from 'react';
import categories from '../Data/categories';
import {
    ArrowRight,
    Check,
    Filter,
    Search,
    ShieldAlert,
    TrendingUp
} from 'lucide-react';

import IssueCard from './IssueCard';

function IssueFeed({
    visiblePosts = [],
    activeTab,
    setActiveTab,
    query,
    setQuery,
    category,
    setCategory,
    onLike,
    onToast,
    onViewAll,
    onViewIssue,
    onShare,
    isAllFeed = false
}) {
    const [filterOpen, setFilterOpen] = useState(false);

    return (
        <section className="feed-panel" id="feed">

            {/* Heading */}
            <div className="section-head">
                <div>
                    <div className="section-kicker">
                        {isAllFeed ? 'PUBLIC COMMUNITY FEED' : 'COMMUNITY PULSE'}
                    </div>

                    <h2>
                        {isAllFeed
                            ? 'All Civic Issues'
                            : 'What’s happening nearby'}
                    </h2>
                </div>

                {!isAllFeed && (
                    <button
                        className="text-button"
                        onClick={onViewAll}
                    >
                        View all
                        <ArrowRight size={15} />
                    </button>
                )}
            </div>

            {/* Trending and Critical tabs: hide on All Feed */}
            {!isAllFeed && (
                <div className="feed-controls">
                    <div className="tabs">
                        <button
                            className={
                                activeTab === 'Trending'
                                    ? 'tab active'
                                    : 'tab'
                            }
                            onClick={() => setActiveTab('Trending')}
                        >
                            <TrendingUp size={15} />
                            Trending
                        </button>

                        <button
                            className={
                                activeTab === 'Critical'
                                    ? 'tab active'
                                    : 'tab'
                            }
                            onClick={() => setActiveTab('Critical')}
                        >
                            <ShieldAlert size={15} />
                            Most critical
                        </button>
                    </div>

                    <FeedFilters
                        query={query}
                        setQuery={setQuery}
                        category={category}
                        setCategory={setCategory}
                        filterOpen={filterOpen}
                        setFilterOpen={setFilterOpen}

                    />
                </div>
            )}

            {/* All Feed search and filters */}
            {isAllFeed && (
                <div className="feed-controls">
                    <FeedFilters
                        query={query}
                        setQuery={setQuery}
                        category={category}
                        setCategory={setCategory}
                        filterOpen={filterOpen}
                        setFilterOpen={setFilterOpen}
                    />
                </div>
            )}

            {/* Issues */}
            <div className="issue-list">
                {visiblePosts.map((post, index) => (
                    <IssueCard
                        key={post.id}
                        post={post}
                        index={index}
                        activeTab={activeTab}
                        onLike={onLike}
                        onToast={onToast}
                        onViewIssue={onViewIssue}
                        onShare={onShare}
                    />
                ))}

                {visiblePosts.length === 0 && (
                    <div className="empty-state">
                        <Search size={20} />

                        <b>No issues found</b>

                        <span>
                            Try another search term or select a different category.
                        </span>
                    </div>
                )}
            </div>
        </section>
    );
}

function FeedFilters({
    query,
    setQuery,
    category,
    setCategory,
    filterOpen,
    setFilterOpen
}) {
    return (
        <div className="control-right">

            {/* Search */}
            <label className="search-box">
                <Search size={15} />

                <input
                    value={query}
                    onChange={event => setQuery(event.target.value)}
                    placeholder="Search issues or areas"
                />
            </label>

            {/* Category filter */}
            <div className="filter-wrap">
                <button
                    className={
                        'filter-btn ' + (filterOpen ? 'selected' : '')
                    }
                    onClick={() => setFilterOpen(!filterOpen)}
                >
                    <Filter size={15} />
                    <span>Filter</span>
                </button>

                {filterOpen && (
                    <div className="filter-menu">
                        {categories.map(item => (
                            <button
                                key={item}
                                className={
                                    category === item ? 'chosen' : ''
                                }
                                onClick={() => {
                                    setCategory(item);
                                    setFilterOpen(false);
                                }}
                            >
                                {item}

                                {category === item && (
                                    <Check size={14} />
                                )}
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default IssueFeed;