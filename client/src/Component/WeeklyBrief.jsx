import {
    ArrowRight,
    ArrowUpRight,
    Clock3,
    ShieldAlert,
    Sparkles
} from 'lucide-react';

function WeeklyBrief({ topCategory, posts }) {
    const resolvedCount = posts.filter(
        p => p.status === 'Resolved'
    ).length;

    return (
        <section className="weekly-card" id="insights">
            <div className="weekly-top">
                <span className="weekly-icon">
                    <Sparkles size={17} />
                </span>
                <span className="week-label">WEEKLY CIVIC BRIEF</span>
                <span className="week-date">WEEK 41</span>
            </div>

            <h2>Your area at a glance</h2>

            <p className="weekly-intro">
                A quick read on what neighbors are reporting this week.
            </p>

            <div className="weekly-highlight">
                <div className="highlight-icon">
                    <ShieldAlert size={17} />
                </div>

                <div>
                    <span>TOP ISSUE</span>
                    <b>{topCategory} reports are up</b>
                    <small>Most reports this week</small>
                </div>

                <div className="change-pill">
                    <ArrowUpRight size={13} />
                    18%
                </div>
            </div>

            <div className="weekly-metrics">
                <div>
                    <span>Reports this week</span>
                    <b>{posts.length + 12}</b>
                </div>

                <div>
                    <span>Resolved</span>
                    <b>{Math.max(1, resolvedCount + 8)}</b>
                </div>
            </div>

            <div className="weekly-foot">
                <span>
                    <Clock3 size={13} />
                    Updated today, 9:00 AM
                </span>

                <button
                    onClick={() =>
                        alert('Your weekly civic brief is up to date.')
                    }
                >
                    Full report <ArrowRight size={13} />
                </button>
            </div>
        </section>
    );
}

export default WeeklyBrief;
