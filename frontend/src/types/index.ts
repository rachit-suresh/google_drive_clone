export interface User {
    id: number;
    username: string;
    email: string;
    createdAt: string;
}

export interface File {
    id: number;
    name: string;
    size: number;
    type: string;
    createdAt: string;
    updatedAt: string;
    ownerId: number;
}

export interface Folder {
    id: number;
    name: string;
    createdAt: string;
    updatedAt: string;
    ownerId: number;
    files: File[];
    folders: Folder[];
}