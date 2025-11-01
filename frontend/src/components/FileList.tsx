import React, { useEffect, useState } from 'react';
import { getFiles } from '../services/api';
import { File } from '../types';

const FileList: React.FC = () => {
    const [files, setFiles] = useState<File[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const fetchFiles = async () => {
            try {
                const fetchedFiles = await getFiles();
                setFiles(fetchedFiles);
            } catch (error) {
                console.error('Error fetching files:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchFiles();
    }, []);

    const handleDelete = async (fileId: string) => {
        // Implement delete functionality here
    };

    const handleRename = async (fileId: string) => {
        // Implement rename functionality here
    };

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div className="file-list">
            <h2>Your Files</h2>
            <ul>
                {files.map(file => (
                    <li key={file.id}>
                        <span>{file.name}</span>
                        <button onClick={() => handleRename(file.id)}>Rename</button>
                        <button onClick={() => handleDelete(file.id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default FileList;