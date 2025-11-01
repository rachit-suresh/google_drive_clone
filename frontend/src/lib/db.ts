import Dexie, { Table } from "dexie";

export interface FileBlob {
  id: string;
  fileId: number;
  blob: Blob;
  uploadedAt: Date;
}

export class GoogleDriveDB extends Dexie {
  fileBlobs!: Table<FileBlob>;

  constructor() {
    super("GoogleDriveDB");

    this.version(1).stores({
      fileBlobs: "id, fileId, uploadedAt",
    });
  }
}

export const db = new GoogleDriveDB();
