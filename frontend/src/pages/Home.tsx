import React, { useEffect, useState } from 'react';
import FileList from '../components/FileList';
import FileUpload from '../components/FileUpload';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { getFiles } from '../services/api';

const Home: React.FC = () => {
    const [files, setFiles] = useState([]);

    useEffect(() => {
        const fetchFiles = async () => {
            const filesData = await getFiles();
            setFiles(filesData);
        };

        fetchFiles();
    }, []);

    return (
        <div className="home-container">
            <Header />
            <div className="main-content">
                <Sidebar />
                <div className="workspace">
                    <FileUpload />
                    <FileList files={files} />
                </div>
            </div>
        </div>
    );
};

export default Home;