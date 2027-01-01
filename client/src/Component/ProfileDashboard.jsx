
import { useMemo, useState } from "react";
import { useAuth } from "../Auth/context/AuthContext";
import {
    UserRound,
    Mail,
    MapPin,
    Pencil,
    FileText,
    CircleAlert,
    CircleCheck,
    Heart,
    MessageCircle,
    Eye,
    EyeOff,
    Trash2,
    CalendarDays,
    ChevronRight,
    X,
    Users,
    ArrowLeft,
    Share2,
    Filter,
    ClipboardList,
    ShieldCheck
} from "lucide-react";

function ProfileDashboard({ user, posts = [], setPosts, onClose }) {
    const { setUser } = useAuth();

    const [isEditing, setIsEditing] = useState(false);
    const [editedName, setEditedName] = useState(user?.name || "");
    const [selectedReport, setSelectedReport] = useState(null);
    const [activeFilter, setActiveFilter] = useState("All");
    const [visibilityFilter, setVisibilityFilter] = useState("All Visibility");

    const myReports = useMemo(
        () => posts.filter(post => post.userId === user?.email),
        [posts, user?.email]
    );

    const totalReports = myReports.length;

    const openReports = myReports.filter(post => {
        const status = (post.status || "Submitted").toLowerCase();
        return !["resolved", "closed", "completed"].includes(status);
    }).length;

    const resolvedReports = myReports.length - openReports;

    const totalLikes = myReports.reduce(
        (total, post) => total + (Number(post.likes) || 0),
        0
    );

    const totalComments = myReports.reduce(
        (total, post) => total + (Number(post.comments) || 0),
        0
    );

    const filteredReports = myReports.filter(post => {
        const status = (post.status || "Submitted").toLowerCase();

        let matchesStatus = true;

        if (activeFilter === "Open") {
            matchesStatus = !["resolved", "closed", "completed"].includes(status);
        } else if (activeFilter === "In Progress") {
            matchesStatus = status.includes("progress") || status.includes("review");
        } else if (activeFilter === "Resolved") {
            matchesStatus = ["resolved", "closed", "completed"].includes(status);
        }

        const isPublic = post.isPublic !== false;

        const matchesVisibility =
            visibilityFilter === "All Visibility" ||
            (visibilityFilter === "Public" && isPublic) ||
            (visibilityFilter === "Hidden" && !isPublic);

        return matchesStatus && matchesVisibility;
    });

    const formatDate = value => {
        if (!value) return "Date unavailable";

        const date = new Date(value);

        if (Number.isNaN(date.getTime())) return "Date unavailable";

        return date.toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric"
        });
    };


    const handleDeleteReport = async (reportId) => {
        const confirmed = window.confirm(
            "Are you sure you want to permanently delete this report?"
        );

        if (!confirmed) return;

        const token = localStorage.getItem("token");

        if (!token) {
            alert("Please log in again.");
            return;
        }

        try {
            const API_URL =
                import.meta.env.VITE_API_URL ||
                "http://localhost:5000/api";

            const response = await fetch(
                `${API_URL}/reports/${reportId}`,
                {
                    method: "DELETE",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Could not delete report."
                );
            }

            // Update the UI only after the server confirms deletion.
            setPosts((currentPosts) =>
                currentPosts.filter(
                    (post) =>
                        String(post.id || post._id) !==
                        String(reportId)
                )
            );

            if (
                String(selectedReport?.id || selectedReport?._id) ===
                String(reportId)
            ) {
                setSelectedReport(null);
            }

            alert("Report permanently deleted.");
        } catch (error) {
            console.error("Report deletion failed:", error);
            alert(error.message || "Could not delete report.");
        }
    };


    const handleToggleVisibility = reportId => {
        setPosts(currentPosts =>
            currentPosts.map(post =>
                post.id === reportId
                    ? { ...post, isPublic: post.isPublic === false }
                    : post
            )
        );

        if (selectedReport?.id === reportId) {
            setSelectedReport(current => ({
                ...current,
                isPublic: current.isPublic === false
            }));
        }
    };

    const handleSaveProfile = event => {
        event.preventDefault();

        if (!editedName.trim()) return;

        setUser({
            ...user,
            name: editedName.trim()
        });

        setIsEditing(false);
    };

    const getStatusClass = status => {
        const value = (status || "Submitted").toLowerCase();

        if (["resolved", "closed", "completed"].includes(value)) {
            return "status-resolved";
        }

        if (value.includes("progress") || value.includes("review")) {
            return "status-progress";
        }

        return "status-open";
    };

    const getReportTitle = post =>
        post.title || post.description || "Civic Issue";

    return (
        <div className="profile-dashboard">
            <div className="profile-dashboard-inner">

                {/* Dashboard heading */}
                <section className="profile-hero">
                    <div className="profile-hero-copy">
                        <span className="profile-eyebrow">
                            <ShieldCheck size={15} />
                            COMMUNITY MEMBER
                        </span>

                        <h1>Profile Dashboard</h1>

                        <p>
                            Manage your profile, track your reports and
                            help make your community better.
                        </p>
                    </div>

                    <div className="profile-hero-art" aria-hidden="true">
                        <div className="hero-sun" />
                        <div className="hero-cloud hero-cloud-one" />
                        <div className="hero-cloud hero-cloud-two" />

                        <div className="hero-city">
                            <span className="city-building building-one" />
                            <span className="city-building building-two" />
                            <span className="city-building building-three" />
                            <span className="city-building building-four" />
                        </div>

                        <div className="hero-hill hill-one" />
                        <div className="hero-hill hill-two" />

                        <div className="hero-tree tree-one">♣</div>
                        <div className="hero-tree tree-two">♣</div>

                        <span className="hero-tagline">
                            Cleaner
                            <br />
                            Safer
                            <br />
                            Greener
                        </span>
                    </div>
                </section>

                {/* Profile information and edit form */}
                <section className="profile-overview-grid">

                    <div className="profile-user-card">
                        <div className="profile-avatar">
                            {(user?.name || "U").charAt(0).toUpperCase()}
                        </div>

                        <div className="profile-user-info">
                            <h2>{user?.name || "Community Member"}</h2>

                            <p>
                                <Mail size={16} />
                                <span>{user?.email || "Email unavailable"}</span>
                            </p>

                            <p>
                                <MapPin size={17} />
                                <span>
                                    {user?.location || "Greater Noida, Uttar Pradesh"}
                                </span>
                            </p>

                            <span className="profile-role">
                                <Users size={16} />
                                Community Member
                            </span>
                        </div>

                        {!isEditing && (
                            <button
                                type="button"
                                className="profile-edit-btn"
                                onClick={() => setIsEditing(true)}
                            >
                                <Pencil size={16} />
                                Edit Profile
                            </button>
                        )}
                    </div>

                    <div className="profile-information-card">
                        {isEditing ? (
                            <form
                                className="profile-edit-form"
                                onSubmit={handleSaveProfile}
                            >
                                <h3>Update Your Information</h3>

                                <label htmlFor="profile-name">
                                    Full Name
                                </label>

                                <div className="profile-input-wrap">
                                    <UserRound size={17} />

                                    <input
                                        id="profile-name"
                                        type="text"
                                        value={editedName}
                                        onChange={event =>
                                            setEditedName(event.target.value)
                                        }
                                        placeholder="Enter your name"
                                        required
                                    />
                                </div>

                                <label htmlFor="profile-email">
                                    Email Address
                                </label>

                                <div className="profile-input-wrap">
                                    <Mail size={17} />

                                    <input
                                        id="profile-email"
                                        type="email"
                                        value={user?.email || ""}
                                        readOnly
                                    />
                                </div>

                                <div className="profile-form-actions">
                                    <button type="submit">
                                        Save Changes
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() => {
                                            setEditedName(user?.name || "");
                                            setIsEditing(false);
                                        }}
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        ) : (
                            <div className="profile-information-summary">
                                <h3>Your Information</h3>

                                <p>
                                    <UserRound size={17} />
                                    {user?.name || "Community Member"}
                                </p>

                                <p>
                                    <Mail size={17} />
                                    {user?.email || "Email unavailable"}
                                </p>

                                <p>
                                    <MapPin size={17} />
                                    {user?.location || "Greater Noida, Uttar Pradesh"}
                                </p>

                                <button
                                    type="button"
                                    className="profile-save-placeholder"
                                    onClick={() => setIsEditing(true)}
                                >
                                    <Pencil size={15} />
                                    Update Information
                                </button>
                            </div>
                        )}
                    </div>
                </section>

                {/* Statistics */}
                <section className="profile-stats">
                    <button
                        type="button"
                        className="profile-stat-card"
                        onClick={() => setActiveFilter("All")}
                    >
                        <span className="profile-stat-icon">
                            <FileText size={27} />
                        </span>

                        <span className="profile-stat-content">
                            <span>Total Reports</span>
                            <strong>{totalReports}</strong>
                            <small>All your submitted issues</small>
                        </span>

                        <ChevronRight className="profile-stat-arrow" size={21} />
                    </button>

                    <button
                        type="button"
                        className="profile-stat-card"
                        onClick={() => setActiveFilter("Open")}
                    >
                        <span className="profile-stat-icon warning-icon">
                            <CircleAlert size={29} />
                        </span>

                        <span className="profile-stat-content">
                            <span>Open Issues</span>
                            <strong>{openReports}</strong>
                            <small>Awaiting resolution</small>
                        </span>

                        <ChevronRight className="profile-stat-arrow" size={21} />
                    </button>

                    <button
                        type="button"
                        className="profile-stat-card"
                        onClick={() => setActiveFilter("Resolved")}
                    >
                        <span className="profile-stat-icon">
                            <CircleCheck size={29} />
                        </span>

                        <span className="profile-stat-content">
                            <span>Resolved Issues</span>
                            <strong>{resolvedReports}</strong>
                            <small>Successfully resolved</small>
                        </span>

                        <ChevronRight className="profile-stat-arrow" size={21} />
                    </button>
                </section>

                {/* My Reports */}
                <section className="my-reports-section">
                    <div className="my-reports-header">
                        <div className="my-reports-title">
                            <span className="reports-title-icon">
                                <ClipboardList size={23} />
                            </span>

                            <div>
                                <h2>My Reports</h2>
                                <p>
                                    View and manage the issues you've reported.
                                </p>
                            </div>
                        </div>

                        <div className="report-filter-controls">
                            {["All", "Open", "In Progress", "Resolved"].map(filter => (
                                <button
                                    key={filter}
                                    type="button"
                                    className={`report-filter-btn ${activeFilter === filter ? "active" : ""
                                        }`}
                                    onClick={() => setActiveFilter(filter)}
                                >
                                    {filter}
                                </button>
                            ))}

                            <label className="visibility-select-wrap">
                                <Eye size={15} />

                                <select
                                    value={visibilityFilter}
                                    onChange={event =>
                                        setVisibilityFilter(event.target.value)
                                    }
                                    aria-label="Filter report visibility"
                                >
                                    <option>All Visibility</option>
                                    <option>Public</option>
                                    <option>Hidden</option>
                                </select>
                            </label>
                        </div>
                    </div>

                    {myReports.length === 0 ? (
                        <div className="profile-empty-state">
                            <span>
                                <FileText size={32} />
                            </span>

                            <h3>No reports yet</h3>

                            <p>
                                Reports you submit to CivicSense will appear here.
                            </p>
                        </div>
                    ) : filteredReports.length === 0 ? (
                        <div className="profile-empty-state">
                            <Filter size={30} />

                            <h3>No matching reports</h3>

                            <p>
                                Try changing your status or visibility filter.
                            </p>

                            <button
                                type="button"
                                onClick={() => {
                                    setActiveFilter("All");
                                    setVisibilityFilter("All Visibility");
                                }}
                            >
                                Clear Filters
                            </button>
                        </div>
                    ) : (
                        <div className="my-reports-list">
                            {filteredReports.map(post => (
                                <article className="my-report-card" key={post.id}>
                                    <div className="my-report-image">
                                        {post.image ? (
                                            <img
                                                src={post.image}
                                                alt={getReportTitle(post)}
                                            />
                                        ) : (
                                            <div className="no-report-image">
                                                <FileText size={30} />
                                                <span>No Image</span>
                                            </div>
                                        )}
                                    </div>

                                    <div className="my-report-content">
                                        <div className="report-card-heading">
                                            <h3>{getReportTitle(post)}</h3>

                                            <div className="report-badges">
                                                <span
                                                    className={`report-status-badge ${getStatusClass(post.status)}`}
                                                >
                                                    {post.status || "Submitted"}
                                                </span>

                                                <span
                                                    className={`report-visibility-badge ${post.isPublic === false
                                                        ? "is-hidden"
                                                        : ""
                                                        }`}
                                                >
                                                    {post.isPublic === false ? (
                                                        <EyeOff size={12} />
                                                    ) : (
                                                        <Eye size={12} />
                                                    )}

                                                    {post.isPublic === false
                                                        ? "Hidden"
                                                        : "Public"}
                                                </span>
                                            </div>
                                        </div>

                                        <p className="report-meta">
                                            <MapPin size={15} />
                                            {post.area || "Location unavailable"}
                                        </p>

                                        <p className="report-meta">
                                            <ClipboardList size={15} />
                                            {post.category || "General Issue"}
                                        </p>

                                        <p className="report-description">
                                            {post.description || "No description provided."}
                                        </p>

                                        <div className="report-card-footer">
                                            <span>
                                                <CalendarDays size={15} />
                                                {formatDate(
                                                    post.createdAt ||
                                                    post.created_at ||
                                                    post.date
                                                )}
                                            </span>

                                            <span>
                                                <Eye size={15} />
                                                {post.views || 0}
                                            </span>

                                            <span>
                                                <Heart size={15} />
                                                {post.likes || 0}
                                            </span>

                                            <span>
                                                <MessageCircle size={15} />
                                                {post.comments || 0}
                                            </span>
                                        </div>

                                        <div className="report-card-actions">
                                            <button
                                                type="button"
                                                className="report-action-btn view-action"
                                                onClick={() => setSelectedReport(post)}
                                            >
                                                View Details
                                            </button>

                                            <button
                                                type="button"
                                                className="report-action-btn visibility-action"
                                                onClick={() =>
                                                    handleToggleVisibility(post.id)
                                                }
                                            >
                                                {post.isPublic === false ? (
                                                    <Eye size={15} />
                                                ) : (
                                                    <EyeOff size={15} />
                                                )}

                                                {post.isPublic === false
                                                    ? "Show Public"
                                                    : "Hide from Public"}
                                            </button>

                                            <button
                                                type="button"
                                                className="report-action-btn delete-action"
                                                onClick={() =>
                                                    handleDeleteReport(post.id)
                                                }
                                            >
                                                <Trash2 size={15} />
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}
                </section>

                {/* Selected report details */}
                {selectedReport && (
                    <section className="report-details">
                        <div className="report-details-header">
                            <div>
                                <span className="reports-title-icon">
                                    <FileText size={21} />
                                </span>

                                <h2>Report Details</h2>
                            </div>

                            <button
                                type="button"
                                onClick={() => setSelectedReport(null)}
                            >
                                <ArrowLeft size={15} />
                                Back to My Reports
                            </button>
                        </div>

                        <div className="report-details-content">
                            <div className="report-details-photo">
                                {selectedReport.image ? (
                                    <img
                                        src={selectedReport.image}
                                        alt={getReportTitle(selectedReport)}
                                    />
                                ) : (
                                    <div className="report-no-image">
                                        <FileText size={40} />
                                        No photo available
                                    </div>
                                )}
                            </div>

                            <div className="report-details-info">
                                <div className="report-details-title-row">
                                    <h3>{getReportTitle(selectedReport)}</h3>

                                    <span
                                        className={`report-status-badge ${getStatusClass(selectedReport.status)}`}
                                    >
                                        {selectedReport.status || "Submitted"}
                                    </span>
                                </div>

                                <div className="report-details-meta">
                                    <span>
                                        <MapPin size={15} />
                                        {selectedReport.area || "Location unavailable"}
                                    </span>

                                    <span>
                                        <ClipboardList size={15} />
                                        {selectedReport.category || "General Issue"}
                                    </span>

                                    <span>
                                        <CalendarDays size={15} />
                                        {formatDate(
                                            selectedReport.createdAt ||
                                            selectedReport.created_at ||
                                            selectedReport.date
                                        )}
                                    </span>
                                </div>

                                <p className="report-details-description">
                                    {selectedReport.description ||
                                        "No description provided."}
                                </p>

                                <div className="report-engagement">
                                    <span>
                                        <Heart size={17} />
                                        {selectedReport.likes || 0} Likes
                                    </span>

                                    <span>
                                        <MessageCircle size={17} />
                                        {selectedReport.comments || 0} Comments
                                    </span>

                                    <span>
                                        <Share2 size={16} />
                                        {selectedReport.shares || 0} Shares
                                    </span>
                                </div>

                                <div className="report-additional-info">
                                    <h4>Additional Information</h4>

                                    <div>
                                        <span>
                                            <small>Reported by</small>
                                            <strong>{user?.name || "Community Member"}</strong>
                                        </span>

                                        <span>
                                            <small>Location</small>
                                            <strong>
                                                {selectedReport.area || "Not available"}
                                            </strong>
                                        </span>

                                        <span>
                                            <small>Severity</small>
                                            <strong>
                                                {selectedReport.severity || "Not specified"}
                                            </strong>
                                        </span>
                                    </div>

                                    <button
                                        type="button"
                                        className="profile-edit-btn"
                                        onClick={() => handleToggleVisibility(selectedReport.id)}
                                    >
                                        {selectedReport.isPublic === false ? (
                                            <Eye size={15} />
                                        ) : (
                                            <EyeOff size={15} />
                                        )}

                                        {selectedReport.isPublic === false
                                            ? "Show Public"
                                            : "Hide from Public"}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </section>
                )}

                <footer className="profile-dashboard-footer">
                    <span>
                        <ShieldCheck size={15} />
                        CivicSense — Building cleaner, safer communities.
                    </span>
                </footer>
            </div>
        </div>
    );
}

export default ProfileDashboard;
