import { ArrowRight, Navigation } from 'lucide-react';

function CommunityMap({ posts, onPickLocation, onToast }) {
    return (
        <section className="map-card" id="map">
            <div className="side-head">
                <div>
                    <div className="section-kicker">LIVE ISSUE MAP</div>
                    <h2>Neighborhood overview</h2>
                </div>

                <button
                    className="tiny-icon"
                    onClick={() => onToast('Map filters are coming soon.')}
                >
                    <Navigation size={16} />
                </button>
            </div>

            <div className="map-art">
                <div className="map-grid" />

                <svg
                    viewBox="0 0 440 250"
                    role="img"
                    aria-label="Illustrated neighborhood map with issue markers"
                >
                    <path className="park" d="M255 0h185v74q-42 8-62 28-36-15-78 15-26-19-59-12V0Z" />

                    <path
                        className="road"
                        d="M-10 88 165 65l100 37 185-23M45 0l49 250m177-250-22 250M0 186l184-38 115 39 141-30"
                    />

                    <path
                        className="road-thin"
                        d="M130 0l17 250M350 0l-30 250M0 130l440 42M0 224l440-48"
                    />

                    <path className="water" d="M-10 245q75-22 115-7t90-5" />

                    <circle className="map-pin pin-red" cx="204" cy="104" r="9" />
                    <circle className="map-pin pin-amber" cx="285" cy="149" r="8" />
                    <circle className="map-pin pin-green" cx="115" cy="166" r="7" />
                    <circle className="map-pin pin-red" cx="338" cy="72" r="7" />
                    <circle className="map-pin pin-amber" cx="166" cy="201" r="6" />
                    <circle className="map-pulse" cx="204" cy="104" r="18" />
                </svg>

                <span className="map-label label-park">City park</span>
                <span className="map-label label-sector">Sector 62</span>
                <span className="map-label label-road">NH 24</span>

                <div className="map-legend">
                    <span><i className="legend-red" />Critical</span>
                    <span><i className="legend-amber" />Elevated</span>
                    <span><i className="legend-green" />Resolved</span>
                </div>
            </div>

            <div className="map-footer">
                <span>
                    <b>{posts.length} reports</b>
                    in your area
                </span>

                <button onClick={onPickLocation}>
                    Explore map
                    <ArrowRight size={14} />
                </button>
            </div>
        </section>
    );
}

export default CommunityMap;
