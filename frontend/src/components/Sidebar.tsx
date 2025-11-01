import React from 'react';
import { Link } from 'react-router-dom';
import './Sidebar.css';

const Sidebar: React.FC = () => {
    return (
        <div className="sidebar">
            <h2>My Drive</h2>
            <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/recent">Recent</Link></li>
                <li><Link to="/starred">Starred</Link></li>
                <li><Link to="/folders">Folders</Link></li>
            </ul>
        </div>
    );
};

export default Sidebar;