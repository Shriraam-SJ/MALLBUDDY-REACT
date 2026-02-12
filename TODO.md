# TODO: Fix Uncaught Runtime Errors in MallBuddy React App

## Information Gathered
- The error occurs in the login function in `src/Login.jsx`, where an Axios POST request to `http://localhost:5000/api/login` fails with a Network Error, likely because the backend server is not running or the database connection fails.
- The backend `backend/server.js` is configured to connect to MongoDB Atlas with URI `mongodb+srv://<db_username>:<db_password>@mallbuddy.pevuvqk.mongodb.net/?appName=MallBuddy`, but placeholders need to be replaced with actual credentials.
- No try-catch block in the login function, leading to uncaught promises and runtime errors.

## Plan
- [ ] Add try-catch error handling to the `login` function in `src/Login.jsx` to catch Axios errors and display user-friendly alerts instead of uncaught errors.
- [ ] Ensure backend can connect to MongoDB Atlas by adding connection options if needed (e.g., for mongoose).
- [ ] Test the login functionality after changes.

## Dependent Files
- `src/Login.jsx`: Add error handling.
- `backend/server.js`: Verify and update connection if necessary.

## Followup Steps
- Replace `<db_username>` and `<db_password>` in `backend/server.js` with actual MongoDB Atlas credentials.
- Start the backend server and test the connection.
- Run the React app and test login with valid/invalid credentials.
