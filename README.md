# Google Drive Clone

This project is a full-stack web application that replicates the functionality of Google Drive. It consists of a frontend built with React and a backend powered by FastAPI, with SQLite as the database.

## Project Structure

```
google-drive-clone
├── frontend          # Frontend application
│   ├── src          # Source files for the React app
│   ├── public       # Public assets
│   ├── package.json # Frontend dependencies and scripts
│   └── tsconfig.json# TypeScript configuration
├── backend           # Backend application
│   ├── app          # FastAPI application files
│   └── requirements.txt # Backend dependencies
└── README.md        # Project documentation
```

## Technologies Used

- **Frontend**: React, TypeScript, CSS
- **Backend**: FastAPI, SQLAlchemy, SQLite
- **Database**: SQLite

## Setup Instructions

### Frontend

1. Navigate to the `frontend` directory:
   ```
   cd frontend
   ```

2. Install the dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm start
   ```

### Backend

1. Navigate to the `backend` directory:
   ```
   cd backend
   ```

2. Install the dependencies:
   ```
   pip install -r requirements.txt
   ```

3. Run the FastAPI application:
   ```
   uvicorn app.main:app --reload
   ```

## Features

- User authentication (login and registration)
- File upload and management (upload, delete, rename)
- File and folder organization
- Responsive design for various devices

## Future Improvements

- Implement user-specific file storage
- Add sharing capabilities for files and folders
- Enhance the UI/UX for better user experience

## License

This project is open-source and available under the MIT License.