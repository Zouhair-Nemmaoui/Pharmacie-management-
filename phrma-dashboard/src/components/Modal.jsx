import React from "react";
import './component.css';

export default function Modal({ children, onClose }) {
    return (
        <div className="mdl">
            <div className="mm">
                {children}

                <button onClick={onClose} className="clos">
                Close
                </button>
            </div>
        </div>
    );
} 