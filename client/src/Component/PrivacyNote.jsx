import { Leaf } from 'lucide-react';

function PrivacyNote() {
    return (
        <div className="privacy-note">
            <span className="privacy-mark">
                <Leaf size={16} />
            </span>
            <p>
                <b>Better neighborhoods start here.</b>
                <br />
                Your reports help local teams see what needs attention.
            </p>
        </div>
    );
}

export default PrivacyNote;
