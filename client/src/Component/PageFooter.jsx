function PageFooter({ onToast }) {
    return (
        <footer className="page-footer">
            <span>© 2026 CivicSense</span>

            <span>
                <a
                    href="#privacy"
                    onClick={e => {
                        e.preventDefault();
                        onToast('Privacy settings will be available with account setup.');
                    }}
                >
                    Privacy
                </a>

                <a
                    href="#about"
                    onClick={e => {
                        e.preventDefault();
                        onToast('CivicSense community intelligence.');
                    }}
                >
                    About
                </a>

                <span className="demo-label">
                    REAL DATA · AI ANALYSIS SIMULATED
                </span>
            </span>
        </footer>
    );
}

export default PageFooter;
