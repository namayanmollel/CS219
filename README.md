SimpleSchedule
CS 219 Final Project
Team: CSS Enthusiast
Members: Michelle Mollel, Gabrielle Harper, and Yousef Almohsin

About the Project
SimpleSchedule is a web app that allows users to manage appointments, set their availability, and share a booking link with others. Guests can book appointments without creating an account. User information, appointments, availability, and settings are saved in MongoDB.

Technologies Used
- HTML, CSS, and JavaScript
- Node.js
- MongoDB and the MongoDB Node.js driver
- Node.js crypto (scrypt) for password hashing
- Git and GitHub

How to Run
Make sure you have Node.js 20.6 or newer, npm, Git, and access to MongoDB.
1. Clone the repository and install the dependencies:
   git clone https://github.com/namayanmollel/CS219.git
   cd CS219
   npm install

2. Create a .env file in the main project folder:
   MONGODB_URI=your_mongodb_connection_string
   PORT=3000
   Replace the placeholder with your MongoDB Atlas connection string, or use
   mongodb://127.0.0.1:27017 if MongoDB is running locally. For Atlas, allow your IP 
   address in Network Access. The database name is simpleschedule. 
   
3. Start the server:
   npm start

4. Open http://localhost:3000 in your browser.

Test Account
- Email: demo@simpleschedule.com
- Password: SimpleSchedule2026!
If you are using a new database, create an account with these credentials first. The reset password page displays a confirmation message only and does not send an actual email.

## Screenshots

### Sign In
![Sign In](screenshots/sign-in.png)

### Create Account
![Create Account](screenshots/create-account.png)

### Reset Password
![Reset Password](screenshots/Reset-password.png)

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Upcoming Appointments
![Upcoming Appointments](screenshots/appoitments.png)

### All Appointments
![All Appointments](screenshots/all.png)

### Cancelled Appointments
![Cancelled Appointments](screenshots/cancelled.png)

### New Appointment Form
![New Appointment Form](screenshots/new-appointment-form.png)

### Availability
![Availability](screenshots/availability.png)

### Settings
![Settings](screenshots/settings.png)

### Public Booking Page
![Public Booking Page](screenshots/booking.png)

### Booking Form
![Booking Form](screenshots/booking%20form.png)

### Booking Confirmation
![Booking Confirmation](screenshots/booked.png)

Deployment

The app is not deployed and runs locally.

Resources
- Figma prototype
- Professor-provided starter code
Additional technical references:
- MDN Web Docs
- Node.js documentation
- MongoDB documentation
- MongoDB Atlas documentation
- GitHub documentation