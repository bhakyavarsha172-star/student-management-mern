require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();

app.use(cors({
    origin: 'http://localhost:5173'
}));

app.use(express.json());

// API routes
app.use('/api/students', require('./routes/studentRoutes'));
app.use('/api/parents', require('./routes/parentRoutes'));
app.use('/api/departments', require('./routes/departmentRoutes'));
app.use('/api/staff', require('./routes/staffRoutes'));

app.get('/', (req, res) => {
    res.send("College Management API Running");
});

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
});