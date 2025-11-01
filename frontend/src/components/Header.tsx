import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="header">
            <h1>Google Drive Clone</h1>
            <div className="auth-options">
                <button>Login</button>
                <button>Register</button>
            </div>
        </header>
    );
};

export default Header;