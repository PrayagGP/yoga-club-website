const express = require('express');
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const compression = require('compression');
const session = require('express-session');
const { body, validationResult } = require('express-validator');
require('dotenv').config();

const app = express();

// Database connection - with fallback for demo mode
const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'yoga_club_nitk',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
};

// Create pool but handle connection errors gracefully
let pool;
try {
    pool = mysql.createPool(dbConfig);
    console.log('✅ Database pool created successfully');
} catch (error) {
    console.log('⚠️ Database not available, running in demo mode');
    pool = null;
}

// Middleware - Helmet completely disabled for debugging JavaScript issues
// All security headers removed to test if they're blocking JavaScript execution
app.use(compression());
app.use(morgan('combined'));

// Rate limiting
const limiter = rateLimit({
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000,
    max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100,
    message: 'Too many requests from this IP, please try again later.'
});
app.use('/api/', limiter);

// CORS configuration - Allow all origins in development
app.use(cors({
    origin: process.env.NODE_ENV === 'production' ? process.env.FRONTEND_URL : true,
    credentials: true
}));

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Session configuration
app.use(session({
    secret: process.env.SESSION_SECRET || 'fallback-secret',
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: process.env.NODE_ENV === 'production',
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000
    }
}));

// Serve static files
app.use(express.static('.'));

// JWT Authentication middleware
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Access token required' });
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ error: 'Invalid token' });
        }
        req.user = user;
        next();
    });
};

// Admin middleware
const requireAdmin = (req, res, next) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ error: 'Admin access required' });
    }
    next();
};

// Validation middleware
const validateRegistration = [
    body('username').isLength({ min: 3 }).withMessage('Username must be at least 3 characters'),
    body('email').isEmail().withMessage('Valid email required'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
    body('fullName').isLength({ min: 2 }).withMessage('Full name required')
];

const validateLogin = [
    body('email').isEmail().withMessage('Valid email required'),
    body('password').notEmpty().withMessage('Password required')
];

// Helper function to handle validation errors
const handleValidationErrors = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    next();
};

// AUTHENTICATION ROUTES

// Register - Demo mode fallback
app.post('/api/auth/register', validateRegistration, handleValidationErrors, async (req, res) => {
    try {
        if (!pool) {
            // Demo mode - simulate successful registration
            const { username, email, fullName, experienceLevel } = req.body;
            const token = jwt.sign(
                { id: 1, email, role: 'user' },
                process.env.JWT_SECRET || 'demo-secret',
                { expiresIn: '7d' }
            );
            return res.status(201).json({
                message: 'Demo: User registered successfully',
                token,
                user: { id: 1, username, email, fullName, role: 'user', experienceLevel: experienceLevel || 'beginner' }
            });
        }

        const { username, email, password, fullName, phone, experienceLevel } = req.body;
        
        // Check if user already exists
        const [existingUsers] = await pool.execute(
            'SELECT id FROM users WHERE email = ? OR username = ?',
            [email, username]
        );

        if (existingUsers.length > 0) {
            return res.status(400).json({ error: 'User already exists' });
        }

        // Hash password
        const saltRounds = parseInt(process.env.BCRYPT_ROUNDS) || 12;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        // Insert user
        const [result] = await pool.execute(
            'INSERT INTO users (username, email, password_hash, full_name, phone, experience_level) VALUES (?, ?, ?, ?, ?, ?)',
            [username, email, hashedPassword, fullName, phone || null, experienceLevel || 'beginner']
        );

        // Generate token
        const token = jwt.sign(
            { id: result.insertId, email, role: 'user' },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN }
        );

        res.status(201).json({
            message: 'User registered successfully',
            token,
            user: {
                id: result.insertId,
                username,
                email,
                fullName,
                role: 'user',
                experienceLevel: experienceLevel || 'beginner'
            }
        });
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({ error: 'Registration failed' });
    }
});

// Login - Demo mode fallback
app.post('/api/auth/login', validateLogin, handleValidationErrors, async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!pool) {
            // Demo mode - simulate login
            if (email === 'admin@nitk.edu.in' && password === 'admin123') {
                const token = jwt.sign(
                    { id: 1, email, role: 'admin' },
                    process.env.JWT_SECRET || 'demo-secret',
                    { expiresIn: '7d' }
                );
                return res.json({
                    message: 'Demo: Admin login successful',
                    token,
                    user: { id: 1, username: 'admin', email, fullName: 'Admin User', role: 'admin', experienceLevel: 'advanced' }
                });
            } else if (email.includes('@nitk.edu.in') && password === 'user123') {
                const token = jwt.sign(
                    { id: 2, email, role: 'user' },
                    process.env.JWT_SECRET || 'demo-secret',
                    { expiresIn: '7d' }
                );
                return res.json({
                    message: 'Demo: User login successful',
                    token,
                    user: { id: 2, username: 'user', email, fullName: 'Demo User', role: 'user', experienceLevel: 'intermediate' }
                });
            } else {
                return res.status(401).json({ error: 'Demo: Use admin@nitk.edu.in/admin123 or any @nitk.edu.in email with user123' });
            }
        }
        
        // Find user
        const [users] = await pool.execute(
            'SELECT * FROM users WHERE email = ?',
            [email]
        );

        if (users.length === 0) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const user = users[0];

        // Verify password
        const isValid = await bcrypt.compare(password, user.password_hash);
        if (!isValid) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        // Generate token
        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN }
        );

        res.json({
            message: 'Login successful',
            token,
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                fullName: user.full_name,
                role: user.role,
                experienceLevel: user.experience_level
            }
        });
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Login failed' });
    }
});

// Get current user
app.get('/api/auth/me', authenticateToken, async (req, res) => {
    try {
        if (!pool) {
            // Demo mode
            return res.json({ 
                user: { 
                    id: req.user.id, 
                    email: req.user.email, 
                    role: req.user.role,
                    full_name: req.user.role === 'admin' ? 'Admin User' : 'Demo User',
                    username: req.user.role === 'admin' ? 'admin' : 'user',
                    experience_level: req.user.role === 'admin' ? 'advanced' : 'intermediate'
                } 
            });
        }

        const [users] = await pool.execute(
            'SELECT id, username, email, full_name, phone, role, experience_level, created_at FROM users WHERE id = ?',
            [req.user.id]
        );

        if (users.length === 0) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.json({ user: users[0] });
    } catch (error) {
        console.error('Get user error:', error);
        res.status(500).json({ error: 'Failed to get user data' });
    }
});

// EVENT ROUTES

// Get all active events
app.get('/api/events', async (req, res) => {
    try {
        if (!pool) {
            // Demo mode - return sample events
            const demoEvents = [
                {
                    id: 1,
                    title: 'NITK Yoga Workshop',
                    description: 'Join us for an intensive 3-day yoga workshop focusing on advanced poses and meditation techniques.',
                    event_type: 'workshop',
                    start_date: '2024-03-15',
                    end_date: '2024-03-17',
                    start_time: '09:00:00',
                    end_time: '17:00:00',
                    location: 'NITK Campus, Surathkal',
                    max_participants: 30,
                    current_participants: 3,
                    registration_fee: 500.00,
                    status: 'active',
                    created_by_name: 'Admin User'
                },
                {
                    id: 2,
                    title: 'Wellness Retreat',
                    description: 'A peaceful weekend retreat combining yoga, meditation, and mindfulness practices in nature.',
                    event_type: 'retreat',
                    start_date: '2024-04-05',
                    end_date: '2024-04-07',
                    location: 'Coorg Hills Resort',
                    max_participants: 25,
                    current_participants: 2,
                    registration_fee: 2500.00,
                    status: 'active',
                    created_by_name: 'Admin User'
                }
            ];
            return res.json(demoEvents);
        }

        const [events] = await pool.execute(`
            SELECT e.*, u.full_name as created_by_name 
            FROM events e 
            LEFT JOIN users u ON e.created_by = u.id 
            WHERE e.status = 'active' 
            ORDER BY e.start_date ASC
        `);
        res.json(events);
    } catch (error) {
        console.error('Get events error:', error);
        res.status(500).json({ error: 'Failed to fetch events' });
    }
});

// WEBINAR ROUTES

// Get all active webinars
app.get('/api/webinars', async (req, res) => {
    try {
        if (!pool) {
            // Demo mode - return sample webinars
            const demoWebinars = [
                {
                    id: 1,
                    title: 'Morning Meditation Session',
                    description: 'Start your day with guided meditation and breathing exercises.',
                    webinar_type: 'live',
                    session_date: '2024-03-20',
                    session_time: '07:00:00',
                    duration_minutes: 45,
                    timezone: 'IST',
                    max_participants: 50,
                    current_participants: 3,
                    status: 'scheduled',
                    instructor_name: 'Dr. Sunita Patel',
                    created_by_name: 'Admin User'
                }
            ];
            return res.json(demoWebinars);
        }

        const [webinars] = await pool.execute(`
            SELECT w.*, u.full_name as created_by_name 
            FROM webinars w 
            LEFT JOIN users u ON w.created_by = u.id 
            WHERE w.status IN ('scheduled', 'live') 
            ORDER BY w.session_date ASC, w.session_time ASC
        `);
        res.json(webinars);
    } catch (error) {
        console.error('Get webinars error:', error);
        res.status(500).json({ error: 'Failed to fetch webinars' });
    }
});

// ADMIN ROUTES

// Get admin dashboard stats
app.get('/api/admin/stats', authenticateToken, requireAdmin, async (req, res) => {
    try {
        if (!pool) {
            // Demo mode stats
            return res.json({
                total_users: 6,
                active_events: 4,
                active_webinars: 4,
                total_event_registrations: 10,
                total_webinar_registrations: 9,
                new_messages: 3,
                new_feedback: 5,
                pending_feedback: 2
            });
        }

        const [stats] = await pool.execute(`
            SELECT 
                (SELECT COUNT(*) FROM users WHERE role = 'user') as total_users,
                (SELECT COUNT(*) FROM events WHERE status = 'active') as active_events,
                (SELECT COUNT(*) FROM webinars WHERE status IN ('scheduled', 'live')) as active_webinars,
                (SELECT COUNT(*) FROM event_registrations) as total_event_registrations,
                (SELECT COUNT(*) FROM webinar_registrations) as total_webinar_registrations,
                (SELECT COUNT(*) FROM contact_messages WHERE status = 'new') as new_messages,
                (SELECT COUNT(*) FROM feedback WHERE status = 'new') as new_feedback,
                (SELECT COUNT(*) FROM feedback WHERE status IN ('new', 'in_progress')) as pending_feedback
        `);

        res.json(stats[0]);
    } catch (error) {
        console.error('Get stats error:', error);
        res.status(500).json({ error: 'Failed to fetch statistics' });
    }
});

// Submit contact message
app.post('/api/contact', async (req, res) => {
    try {
        const { name, email, message } = req.body;

        if (!pool) {
            // Demo mode
            console.log('Demo: Contact message received:', { name, email, message });
            return res.json({ message: 'Demo: Message sent successfully' });
        }

        await pool.execute(
            'INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)',
            [name, email, message]
        );

        res.json({ message: 'Message sent successfully' });
    } catch (error) {
        console.error('Contact message error:', error);
        res.status(500).json({ error: 'Failed to send message' });
    }
});

// Submit feedback from contact page
app.post('/api/feedback', async (req, res) => {
    try {
        const { name, email, phone, subject, message } = req.body;

        // Validation
        if (!name || !email || !subject || !message) {
            return res.status(400).json({ error: 'Name, email, subject, and message are required' });
        }

        if (!pool) {
            // Demo mode
            console.log('Demo: Feedback received:', { name, email, phone, subject, message });
            return res.json({ message: 'Demo: Feedback sent successfully! We\'ll get back to you soon.' });
        }

        // Determine priority based on subject
        let priority = 'medium';
        if (subject === 'complaint') priority = 'high';
        else if (subject === 'suggestion' || subject === 'feedback') priority = 'low';

        await pool.execute(
            'INSERT INTO feedback (name, email, phone, subject, message, priority) VALUES (?, ?, ?, ?, ?, ?)',
            [name, email, phone || null, subject, message, priority]
        );

        res.json({ message: 'Feedback sent successfully! We\'ll get back to you soon.' });
    } catch (error) {
        console.error('Feedback submission error:', error);
        res.status(500).json({ error: 'Failed to send feedback' });
    }
});

// Register for event (requires authentication)
app.post('/api/events/:id/register', authenticateToken, async (req, res) => {
    try {
        if (!pool) {
            // Demo mode
            return res.json({ message: 'Demo: Successfully registered for event' });
        }

        const eventId = req.params.id;
        const { experienceLevel, specialRequirements } = req.body;

        // Implementation for real database registration
        res.json({ message: 'Registration system will be implemented with database' });
    } catch (error) {
        console.error('Event registration error:', error);
        res.status(500).json({ error: 'Registration failed' });
    }
});

// Register for webinar (requires authentication)
app.post('/api/webinars/:id/register', authenticateToken, async (req, res) => {
    try {
        if (!pool) {
            // Demo mode
            return res.json({ message: 'Demo: Successfully registered for webinar' });
        }

        const webinarId = req.params.id;
        const { timezone, sendReminders, questionsTopics } = req.body;

        // Implementation for real database registration
        res.json({ message: 'Registration system will be implemented with database' });
    } catch (error) {
        console.error('Webinar registration error:', error);
        res.status(500).json({ error: 'Registration failed' });
    }
});

// ADMIN ROUTES

// Create event (admin only)
app.post('/api/events', authenticateToken, requireAdmin, async (req, res) => {
    try {
        if (!pool) {
            // Demo mode
            return res.json({ 
                message: 'Demo: Event created successfully', 
                event: { id: Date.now(), ...req.body } 
            });
        }

        const { 
            title, 
            eventType, 
            description, 
            startDate, 
            endDate, 
            startTime, 
            endTime, 
            location, 
            maxParticipants, 
            registrationFee, 
            status, 
            requirements 
        } = req.body;

        const [result] = await pool.execute(
            `INSERT INTO events (
                title, event_type, description, start_date, end_date, 
                start_time, end_time, location, max_participants, 
                registration_fee, status, requirements, created_by
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                title, eventType, description, startDate, endDate,
                startTime, endTime, location, maxParticipants,
                registrationFee || 0, status || 'active', requirements, req.user.id
            ]
        );

        res.status(201).json({
            message: 'Event created successfully',
            event: {
                id: result.insertId,
                title,
                eventType,
                startDate,
                location
            }
        });
    } catch (error) {
        console.error('Create event error:', error);
        res.status(500).json({ error: 'Failed to create event' });
    }
});

// Create webinar (admin only)
app.post('/api/webinars', authenticateToken, requireAdmin, async (req, res) => {
    try {
        if (!pool) {
            // Demo mode
            return res.json({ 
                message: 'Demo: Webinar created successfully', 
                webinar: { id: Date.now(), ...req.body } 
            });
        }

        const { 
            title, 
            webinarType, 
            description, 
            sessionDate, 
            sessionTime, 
            durationMinutes, 
            timezone, 
            meetingLink, 
            maxParticipants, 
            instructorName, 
            instructorBio, 
            status 
        } = req.body;

        const [result] = await pool.execute(
            `INSERT INTO webinars (
                title, webinar_type, description, session_date, session_time, 
                duration_minutes, timezone, meeting_link, max_participants, 
                instructor_name, instructor_bio, status, created_by
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                title, webinarType, description, sessionDate, sessionTime,
                durationMinutes, timezone || 'IST', meetingLink, maxParticipants,
                instructorName, instructorBio, status || 'scheduled', req.user.id
            ]
        );

        res.status(201).json({
            message: 'Webinar created successfully',
            webinar: {
                id: result.insertId,
                title,
                webinarType,
                sessionDate,
                instructorName
            }
        });
    } catch (error) {
        console.error('Create webinar error:', error);
        res.status(500).json({ error: 'Failed to create webinar' });
    }
});

// Get all registrations (admin only)
app.get('/api/admin/registrations', authenticateToken, requireAdmin, async (req, res) => {
    try {
        if (!pool) {
            // Demo mode
            return res.json({
                eventRegistrations: [
                    {
                        event_title: 'Demo Workshop',
                        user_name: 'John Doe',
                        registration_date: new Date().toISOString(),
                        experience_level: 'beginner'
                    }
                ],
                webinarRegistrations: [
                    {
                        webinar_title: 'Demo Webinar',
                        user_name: 'Jane Smith',
                        registration_date: new Date().toISOString(),
                        timezone: 'IST'
                    }
                ]
            });
        }

        // Get event registrations
        const [eventRegistrations] = await pool.execute(`
            SELECT 
                e.title as event_title,
                u.full_name as user_name,
                er.registration_date,
                er.experience_level
            FROM event_registrations er
            JOIN events e ON er.event_id = e.id
            JOIN users u ON er.user_id = u.id
            ORDER BY er.registration_date DESC
        `);

        // Get webinar registrations
        const [webinarRegistrations] = await pool.execute(`
            SELECT 
                w.title as webinar_title,
                u.full_name as user_name,
                wr.registration_date,
                wr.timezone
            FROM webinar_registrations wr
            JOIN webinars w ON wr.webinar_id = w.id
            JOIN users u ON wr.user_id = u.id
            ORDER BY wr.registration_date DESC
        `);

        res.json({
            eventRegistrations,
            webinarRegistrations
        });
    } catch (error) {
        console.error('Get registrations error:', error);
        res.status(500).json({ error: 'Failed to fetch registrations' });
    }
});

// Get all feedback (admin only)
app.get('/api/admin/feedback', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const { status, subject, priority } = req.query;

        if (!pool) {
            // Demo mode
            return res.json([
                {
                    id: 1,
                    name: 'John Doe',
                    email: 'john@example.com',
                    phone: '+91 9876543210',
                    subject: 'feedback',
                    message: 'Great yoga classes! Really enjoyed the morning session.',
                    status: 'new',
                    priority: 'low',
                    created_at: new Date().toISOString(),
                    admin_notes: null
                },
                {
                    id: 2,
                    name: 'Jane Smith',
                    email: 'jane@example.com',
                    phone: null,
                    subject: 'complaint',
                    message: 'The website was down during registration for the workshop.',
                    status: 'new',
                    priority: 'high',
                    created_at: new Date(Date.now() - 86400000).toISOString(),
                    admin_notes: null
                }
            ]);
        }

        let query = 'SELECT * FROM feedback';
        let params = [];
        let conditions = [];

        if (status) {
            conditions.push('status = ?');
            params.push(status);
        }
        if (subject) {
            conditions.push('subject = ?');
            params.push(subject);
        }
        if (priority) {
            conditions.push('priority = ?');
            params.push(priority);
        }

        if (conditions.length > 0) {
            query += ' WHERE ' + conditions.join(' AND ');
        }

        query += ' ORDER BY created_at DESC';

        const [feedback] = await pool.execute(query, params);
        res.json(feedback);
    } catch (error) {
        console.error('Get feedback error:', error);
        res.status(500).json({ error: 'Failed to fetch feedback' });
    }
});

// Update feedback status (admin only)
app.put('/api/admin/feedback/:id', authenticateToken, requireAdmin, async (req, res) => {
    try {
        const { id } = req.params;
        const { status, priority, admin_notes, assigned_to } = req.body;

        if (!pool) {
            // Demo mode
            return res.json({ message: 'Demo: Feedback updated successfully' });
        }

        const updates = [];
        const params = [];

        if (status) {
            updates.push('status = ?');
            params.push(status);
            if (status === 'resolved') {
                updates.push('resolved_at = CURRENT_TIMESTAMP');
            }
        }
        if (priority) {
            updates.push('priority = ?');
            params.push(priority);
        }
        if (admin_notes !== undefined) {
            updates.push('admin_notes = ?');
            params.push(admin_notes);
        }
        if (assigned_to !== undefined) {
            updates.push('assigned_to = ?');
            params.push(assigned_to || null);
        }

        if (updates.length === 0) {
            return res.status(400).json({ error: 'No valid fields to update' });
        }

        updates.push('updated_at = CURRENT_TIMESTAMP');
        params.push(id);

        await pool.execute(
            `UPDATE feedback SET ${updates.join(', ')} WHERE id = ?`,
            params
        );

        res.json({ message: 'Feedback updated successfully' });
    } catch (error) {
        console.error('Update feedback error:', error);
        res.status(500).json({ error: 'Failed to update feedback' });
    }
});

// Serve index.html only for the root route
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🧘 Yoga Club NITK server running on port ${PORT}`);
    console.log(`🌐 Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`📊 Database: ${pool ? 'Connected' : 'Demo Mode (MySQL not available)'}`);
    console.log(`🎯 Access: http://localhost:${PORT}`);
});

// Graceful shutdown
process.on('SIGTERM', async () => {
    console.log('SIGTERM received, shutting down gracefully...');
    if (pool) await pool.end();
    process.exit(0);
});