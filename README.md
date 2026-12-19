\# Personal Expense Tracker API



A RESTful API built with Node.js, Express.js, MongoDB, and Mongoose to manage users and personal expenses.



\## Technologies

\- Node.js

\- Express.js

\- MongoDB

\- Mongoose

\- bcryptjs

\- JSON Web Token (JWT)

\- validator



\## Installation



1\. Clone the repository:

```bash

git clone https://github.com/Zainab-Elsayed27/Task-4-Backend.git

```



2\. Install dependencies:

```bash

npm install

```



3\. Make sure MongoDB is running.



4\. Create a `.env` file if your project uses environment variables.



5\. Start the server:

```bash

node src/app.js

```



The server runs on port 3001.



\## API Routes



\### User Routes

\- POST `/users` – Register a new user.

\- POST `/login` – Login.

\- GET `/profile` – Get user profile.

\- PATCH `/profile` – Update user profile.

\- DELETE `/profile` – Delete user profile.

\- DELETE `/logout` – Logout.

\- DELETE `/logoutAll` – Logout from all sessions.



\### Expense Routes

\- POST `/expenses` – Create an expense.

\- GET `/expenses` – Get all user expenses.

\- GET `/expenses/:id` – Get a specific expense.

\- PATCH `/expenses/:id` – Update an expense.

\- DELETE `/expenses/:id` – Delete an expense.



\## Authentication



Protected routes require a JWT token in the Authorization header:



`Bearer YOUR\_TOKEN`



\## Database



MongoDB database name: `expense-tracker`



\## Author



Zainab Elsayed

