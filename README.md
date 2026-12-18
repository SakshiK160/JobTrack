# JobTrack – Job Application Tracker

JobTrack is a MERN stack web application that helps job seekers organize and track their job applications in one place.

## Features

- Add new job applications.
- View all saved applications.
- Edit existing application details.
- Delete applications with confirmation.
- Track application statuses: Applied, Interview, Offer, Rejected.
- Dashboard with application statistics.
- Store application data in MongoDB.

## Technologies Used

- MongoDB – Database
- Express.js – Backend API
- React.js – Frontend
- Node.js – Backend runtime
- Vite – Frontend development and build tool
- Mongoose – MongoDB object modeling
- Lucide React – Icons

## Project Structure

```text
JobTrack/
├── client/
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       └── styles.css
├── server/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── models/
│       ├── routes/
│       └── utils/
├── package.json
└── .gitignore
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Community Server

### 1. Clone the repository

```bash
git clone https://github.com/SakshiK160/JobTrack.git
cd JobTrack
```

### 2. Install dependencies

```bash
npm install
npm run install:all
```

### 3. Configure environment variables

Create a `.env` file inside the `server` folder.

Add:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/jobtrack
```

### 4. Start MongoDB

Make sure your local MongoDB server is running.

### 5. Run the application

From the project root:

```bash
npm run dev
```

Frontend: http://localhost:5173

Backend: http://localhost:5000

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/applications` | Get all applications |
| GET | `/api/applications/:id` | Get one application |
| POST | `/api/applications` | Create an application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |

## Testing

Run backend validation tests:

```bash
npm test
```

Build the frontend:

```bash
npm run build
```

Manual testing performed:
- Created a job application.
- Edited an existing application.
- Changed its application status.
- Deleted an application after confirmation.
- Verified the frontend build completed successfully.
- Verified the backend connected to MongoDB.

## CodeZero AI Development Experience

I used the CodeZero VS Code extension during development.

### Development activities

1. **Project review:** Used CodeZero to review the existing project structure and identify missing functionality.
2. **Implementation planning:** Used CodeZero to prepare a plan for adding edit and delete functionality.
3. **Edit functionality:** Used CodeZero to implement a pre-filled edit form and PUT API request.
4. **Delete functionality:** Used CodeZero to implement delete confirmation and DELETE API request.
5. **Build verification:** Used CodeZero to run the frontend production build.

### Independent verification

I independently tested creating, editing, and deleting applications through the frontend. I also checked the backend MongoDB connection message and confirmed that the frontend build succeeded.

## Future Improvements

- User authentication.
- Search and filter applications.
- Sorting and pagination.
- Automated API and frontend tests.
- Deployment to a cloud platform.

## Author

Software Developer Intern Assessment Project  
**Project:** JobTrack  
**GitHub:** https://github.com/SakshiK160/JobTrack
