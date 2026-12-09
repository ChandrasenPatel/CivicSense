import {
    Activity,
    ArrowDownRight,
    ArrowUpRight,
    Check,
    ShieldAlert,
    TrendingUp
} from 'lucide-react';

function StatsGrid({ openCount, highRisk, resolvedCount, topCategory }) {
    return (
        <section className="stat-grid" aria-label="Community snapshot">
            <div className="stat-card">
                <span className="stat-icon green">
                    <Activity size={19} />
                </span>
                <span className="stat-label">Open issues nearby</span>
                <strong>{openCount}</strong>
                <span className="stat-note">
                    <ArrowDownRight size={14} />
                    12% this week
                </span>
                <div className="sparkline">
                    <i /><i /><i /><i /><i /><i /><i /><i />
                </div>
            </div>

            <div className="stat-card">
                <span className="stat-icon amber">
                    <ShieldAlert size={19} />
                </span>
                <span className="stat-label">Need attention</span>
                <strong>{highRisk}</strong>
                <span className="stat-note muted">
                    High or critical severity
                </span>
                <div className="stat-underline amber-line" />
            </div>

            <div className="stat-card">
                <span className="stat-icon blue">
                    <Check size={19} />
                </span>
                <span className="stat-label">Resolved this week</span>
                <strong>
                    {resolvedCount}
                </strong>
                <span className="stat-note">
                    <ArrowUpRight size={14} />
                    Community-led progress
                </span>
                <div className="stat-underline blue-line" />
            </div>

            <div className="stat-card">
                <span className="stat-icon purple">
                    <TrendingUp size={19} />
                </span>
                <span className="stat-label">Top reported category</span>
                <strong className="category-stat">{topCategory}</strong>
                <span className="stat-note muted">Across your area</span>
                <div className="stat-underline purple-line" />
            </div>
        </section>
    );
}

export default StatsGrid;
