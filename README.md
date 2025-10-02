# 🧘‍♀️ Yoga Club NITK - Modern Web Application

A comprehensive web application for managing the Yoga Club at NIT Karnataka. Features modern UI/UX, user authentication, event management, webinar scheduling, and feedback systems.

## 🌟 Features

- **Modern Glass-morphism UI** with responsive design
- **User Authentication System** (Login/Register)
- **Event Management** - Create and manage yoga workshops, retreats, training sessions
- **Webinar System** - Schedule and manage online yoga sessions
- **Admin Dashboard** - Complete management interface
- **Feedback System** - User feedback collection and management
- **Interactive Tutorials** - Embedded yoga video tutorials
- **Real-time Notifications** and alerts
- **Mobile-Responsive** design

## 🚀 Quick Start

### Prerequisites

Make sure you have the following installed:
- **Node.js** (v16.0.0 or higher) - [Download here](https://nodejs.org/)
- **MySQL** (v8.0 or higher) - [Download here](https://dev.mysql.com/downloads/mysql/)
- **Git** - [Download here](https://git-scm.com/)

### 🏃‍♂️ Super Quick Setup (Recommended)

```bash
# Clone and setup everything in one go
git clone https://github.com/your-username/yoga-club-nitk.git
cd yoga-club-nitk
npm run setup
```

Then just:
1. Update database password in `.env` file
2. Create database: `mysql -u root -p -e "CREATE DATABASE yoga_club_nitk;"`
3. Import schema: `npm run setup-db`
4. Start server: `npm start`

### 📋 Manual Setup

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/yoga-club-nitk.git
cd yoga-club-nitk
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Database Setup

#### Step 3a: Create MySQL Database
1. Open MySQL Command Line or MySQL Workbench
2. Log in with your MySQL root credentials
3. Create the database:

```sql
CREATE DATABASE yoga_club_nitk;
```

#### Step 3b: Import Database Schema
```bash
# Navigate to project directory
# Run this command (you'll be prompted for MySQL password)
mysql -u root -p yoga_club_nitk < database/schema.sql
```

#### Step 3c: (Optional) Import Sample Data
```bash
mysql -u root -p yoga_club_nitk < database/sample_data.sql
```

### 4. Environment Configuration

Create a `.env` file in the root directory and configure your settings:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password_here
DB_NAME=yoga_club_nitk

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_2024_yoga_club_nitk
JWT_EXPIRES_IN=7d
JWT_COOKIE_EXPIRES_IN=7

# Session Configuration
SESSION_SECRET=your_session_secret_key_change_this_in_production_2024

# Email Configuration (Optional - for notifications)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password

# Application Configuration
ADMIN_EMAIL=admin@nitk.edu.in
BCRYPT_ROUNDS=12
FRONTEND_URL=http://localhost:3000

# File Upload Configuration
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### 5. Start the Application

```bash
# Start the server
npm start

# For development with auto-restart
npm run dev
```

The application will be available at: **http://localhost:3000**

## 📁 Project Structure

```
yoga-club-nitk/
├── database/                 # Database files
│   ├── schema.sql           # Database schema
│   ├── sample_data.sql      # Sample data
│   ├── create_feedback_table.sql
│   └── update_feedback.sql
├── js/                      # Frontend JavaScript
│   └── auth.js             # Authentication logic
├── client/                  # Frontend build tools (optional)
│   ├── package.json
│   └── tailwind.config.js
├── node_modules/            # Node.js dependencies
├── uploads/                 # File upload directory (created automatically)
├── index.html              # Main frontend page
├── contact.html            # Contact/Feedback page
├── server.js               # Main server file
├── package.json            # Node.js project configuration
├── .env                    # Environment variables (create this)
├── .gitignore              # Git ignore file
└── README.md               # This file
```

## 🔑 Default Admin Access

After setting up the database with sample data, you can log in as admin:

- **Email:** `admin@nitk.edu.in`
- **Password:** `admin123`

**⚠️ Important:** Change the admin password after first login!

## 🛠️ Available Scripts

```bash
# Start production server
npm start

# Start development server with auto-restart
npm run dev

# Install client dependencies (if using React)
npm run install-client

# Build client for production
npm run build

# Setup database schema
npm run setup-db

# Populate database with sample data
npm run populate-db
```

## 🔧 Configuration Options

### Database Configuration
- Update database credentials in `.env` file
- Ensure MySQL server is running
- Database will be created automatically when running schema

### Email Configuration (Optional)
For email notifications:
1. Use Gmail with App Password or your SMTP server
2. Update `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, `EMAIL_PASS` in `.env`

### File Uploads
- Files are uploaded to `./uploads` directory
- Maximum file size: 5MB (configurable in `.env`)

## 🚨 Troubleshooting

### Common Issues:

1. **Database Connection Error**
   ```
   Error: ER_ACCESS_DENIED_ERROR
   ```
   **Solution:** Check MySQL credentials in `.env` file

2. **Port Already in Use**
   ```
   Error: EADDRINUSE: address already in use :::3000
   ```
   **Solution:** Change port in `.env` or stop other services using port 3000

3. **Missing Dependencies**
   ```
   Error: Cannot find module 'express'
   ```
   **Solution:** Run `npm install`

4. **Database Schema Not Found**
   ```
   Error: ER_NO_SUCH_TABLE: Table 'yoga_club_nitk.users' doesn't exist
   ```
   **Solution:** Run the database schema: `mysql -u root -p yoga_club_nitk < database/schema.sql`

### Database Reset
If you need to reset the database:
```bash
# Drop and recreate database
mysql -u root -p -e "DROP DATABASE IF EXISTS yoga_club_nitk; CREATE DATABASE yoga_club_nitk;"

# Import schema and sample data
mysql -u root -p yoga_club_nitk < database/schema.sql
mysql -u root -p yoga_club_nitk < database/sample_data.sql
```

## 🔒 Security Notes

1. **Change Default Secrets:** Update all secret keys in `.env` for production
2. **Database Security:** Use strong MySQL passwords
3. **Admin Account:** Change default admin password after first login
4. **Environment Variables:** Never commit `.env` file to version control

## 📱 Technology Stack

- **Frontend:** HTML5, CSS3, JavaScript (ES6+), Glass-morphism design
- **Backend:** Node.js, Express.js
- **Database:** MySQL 8.0+
- **Authentication:** JWT (JSON Web Tokens)
- **Security:** Helmet.js, bcryptjs, express-rate-limit
- **Development:** Nodemon, Concurrently

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add some feature'`
4. Submit a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙋‍♂️ Support

If you encounter any issues:

1. Check the [Troubleshooting](#-troubleshooting) section
2. Review the configuration in `.env` file
3. Ensure all prerequisites are installed
4. Check MySQL server status

For additional help, create an issue in the GitHub repository.

## 🎯 Deployment

### Local Development
Follow the Quick Start guide above.

### Production Deployment
1. Set `NODE_ENV=production` in `.env`
2. Use a process manager like PM2
3. Set up reverse proxy with Nginx
4. Use secure MySQL configuration
5. Enable SSL/HTTPS

---

**Made with ❤️ by Yoga Club NITK Development Team**

🌟 **Star this repository if you found it helpful!**

# Yoga Club NITK - Comprehensive Management System

## 🏛️ **Project Overview**

The Yoga Club NITK is a modern, full-stack web application designed for the National Institute of Technology Karnataka's Yoga Club. This comprehensive system combines a beautiful, responsive frontend with a robust backend to provide complete club management functionality including user authentication, event management, webinar hosting, and administrative controls.

## 🚀 **Key Features**

### **Frontend Features**
- ✨ Modern, futuristic UI with glassmorphism effects
- 🎨 Responsive design that works on all devices
- 🎥 Interactive video tutorials with YouTube integration
- 🌌 Animated particle background
- 💫 Smooth animations and transitions
- 👥 Professional team showcase
- 📱 Mobile-friendly navigation

### **Backend Features**
- 🔐 JWT-based authentication system
- 👨‍💼 Role-based access control (User/Admin)
- 🎯 RESTful API design
- 🛡️ Security middleware (Helmet, CORS, Rate limiting)
- 📊 MySQL database integration
- 📧 Email notifications (configurable)
- 🔄 Session management
- 📝 Comprehensive logging

### **User Management**
- 👤 User registration and login
- 📝 Profile management
- 🎓 Experience level tracking
- 📞 Contact information storage
- 🔒 Secure password hashing

### **Event Management**
- 📅 Create and manage events (Admin)
- 🎪 Multiple event types (Workshops, Retreats, Training, Seminars)
- 📝 Event registration system
- 👥 Participant capacity management
- 💰 Registration fee handling
- 📊 Registration tracking

### **Webinar System**
- 🎥 Live webinar management
- 📺 Multiple webinar types (Live, Recorded, Series)
- 🌍 Timezone support
- 📧 Email reminder system
- 🎓 Instructor profiles
- ❓ Q&A submission system

### **Admin Dashboard**
- 📊 Real-time statistics
- 👥 User management
- 📅 Event creation and management
- 🎥 Webinar creation and management
- 📝 Registration monitoring
- 📨 Contact message management

## 🏗️ **Architecture**

### **Technology Stack**
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: Node.js, Express.js
- **Database**: MySQL
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: bcryptjs, Helmet, CORS
- **Validation**: express-validator
- **Styling**: Custom CSS with CSS Variables
- **Icons**: Font Awesome

### **Project Structure**
```
yoga-club-modern/
├── database/
│   ├── schema.sql          # Database schema
│   └── sample_data.sql     # Sample data for testing
├── js/
│   └── auth.js            # Frontend authentication module
├── index.html             # Main application file
├── server.js              # Express server
├── package.json           # Node.js dependencies
├── .env                   # Environment variables
└── README.md             # This documentation
```

## 🗄️ **Database Design**

### **Tables Overview**

#### **Users Table**
- Primary key: `id`
- Fields: username, email, password_hash, full_name, phone, role, experience_level
- Indexes: email, role
- Purpose: Store user account information and authentication data

#### **Events Table**
- Primary key: `id`
- Fields: title, description, event_type, dates, location, capacity, fees, status
- Foreign key: `created_by` → `users(id)`
- Purpose: Store event information and metadata

#### **Webinars Table**
- Primary key: `id`
- Fields: title, description, session_date, duration, meeting_link, instructor_info
- Foreign key: `created_by` → `users(id)`
- Purpose: Store webinar session information

#### **Event_Registrations Table**
- Composite primary key: `event_id`, `user_id`
- Fields: registration_date, experience_level, special_requirements, payment_status
- Purpose: Track user registrations for events

#### **Webinar_Registrations Table**
- Composite primary key: `webinar_id`, `user_id`
- Fields: registration_date, timezone, send_reminders, questions_topics
- Purpose: Track user registrations for webinars

#### **Contact_Messages Table**
- Primary key: `id`
- Fields: name, email, message, status, created_at, replied_at
- Purpose: Store contact form submissions

#### **Admin_Logs Table**
- Primary key: `id`
- Fields: admin_id, action, table_affected, record_id, description, ip_address
- Purpose: Track administrative actions for security and auditing

#### **User_Sessions Table**
- Primary key: `id`
- Fields: user_id, session_token, expires_at, ip_address, user_agent
- Purpose: Manage user sessions and security

## 🔌 **API Endpoints**

### **Authentication Endpoints**
```
POST /api/auth/register    # User registration
POST /api/auth/login       # User login
GET  /api/auth/me         # Get current user info
POST /api/auth/logout     # User logout
```

### **Event Endpoints**
```
GET  /api/events                    # Get all active events
GET  /api/events/:id               # Get specific event
POST /api/events                   # Create event (Admin only)
POST /api/events/:id/register      # Register for event
PUT  /api/events/:id               # Update event (Admin only)
DELETE /api/events/:id             # Delete event (Admin only)
```

### **Webinar Endpoints**
```
GET  /api/webinars                 # Get all active webinars
GET  /api/webinars/:id            # Get specific webinar
POST /api/webinars                # Create webinar (Admin only)
POST /api/webinars/:id/register   # Register for webinar
PUT  /api/webinars/:id            # Update webinar (Admin only)
DELETE /api/webinars/:id          # Delete webinar (Admin only)
```

### **Admin Endpoints**
```
GET /api/admin/stats               # Dashboard statistics
GET /api/admin/registrations       # All registrations
GET /api/admin/users               # User management
GET /api/admin/contacts            # Contact messages
```

### **General Endpoints**
```
POST /api/contact                  # Submit contact message
GET  /api/health                  # Health check
```

## ⚙️ **Installation & Setup**

### **Prerequisites**
- Node.js (v16 or higher)
- MySQL (v8.0 or higher)
- npm (v8 or higher)

### **Installation Steps**

1. **Clone the repository**
```bash
git clone <repository-url>
cd yoga-club-modern
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup MySQL database**
```bash
# Login to MySQL
mysql -u root -p

# Run the database setup
mysql -u root -p < database/schema.sql
mysql -u root -p < database/sample_data.sql
```

4. **Configure environment variables**
```bash
# Copy and edit the environment file
cp .env.example .env
# Edit .env with your database credentials and other settings
```

5. **Start the application**
```bash
# Development mode
npm run dev

# Production mode
npm start
```

6. **Access the application**
- Open your browser and go to `http://localhost:3000`
- Admin login: `admin@nitk.edu.in` / `admin123`
- Test user login: `priya.sharma@nitk.edu.in` / `user123`

## 🔐 **Security Features**

### **Authentication & Authorization**
- JWT-based authentication with secure token generation
- Password hashing using bcrypt with configurable salt rounds
- Role-based access control (User/Admin roles)
- Session management with automatic expiration

### **Security Middleware**
- **Helmet**: Sets various HTTP headers for security
- **CORS**: Configurable cross-origin resource sharing
- **Rate Limiting**: Prevents abuse with request limiting
- **Input Validation**: Server-side validation using express-validator
- **SQL Injection Protection**: Parameterized queries

### **Data Protection**
- Sensitive data encryption
- Secure password storage
- Input sanitization
- XSS protection
- CSRF protection

## 🎨 **Frontend Architecture**

### **Design System**
- **Colors**: CSS custom properties for consistent theming
- **Typography**: Inter and Playfair Display fonts
- **Components**: Modular, reusable UI components
- **Animations**: Smooth transitions and micro-interactions
- **Responsive**: Mobile-first design approach

### **JavaScript Architecture**
- **ModernYogaApp**: Main application class
- **AuthManager**: Authentication management
- **Event-driven**: Event listeners for user interactions
- **API Integration**: Fetch-based API communication
- **State Management**: Local storage for user state

### **UI Features**
- **Glassmorphism**: Modern glass effect styling
- **Particle Background**: Animated floating particles
- **Video Integration**: YouTube embed with privacy mode
- **Modal System**: Overlay modals for forms and content
- **Loading States**: User feedback during async operations

## 📊 **Admin Dashboard Features**

### **Statistics Dashboard**
- Total registered users
- Active events count
- Active webinars count
- Registration statistics
- New contact messages
- Real-time data updates

### **Event Management**
- Create new events with detailed information
- Edit existing events
- View registration lists
- Manage participant capacity
- Track payment status

### **Webinar Management**
- Schedule live webinars
- Create webinar series
- Manage instructor information
- Track participant registrations
- Send email reminders

### **User Management**
- View all registered users
- Manage user roles
- Track user activity
- Handle user support requests

## 🔧 **Configuration**

### **Environment Variables**
```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=yoga_club_nitk

# JWT Configuration
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=7d

# Email Configuration
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

### **Database Configuration**
- Connection pooling for optimal performance
- Automatic reconnection handling
- Query optimization with indexes
- Foreign key constraints for data integrity

## 🚦 **API Response Format**

### **Success Response**
```json
{
  "success": true,
  "data": {...},
  "message": "Operation successful"
}
```

### **Error Response**
```json
{
  "success": false,
  "error": "Error message",
  "errors": [...] // For validation errors
}
```

## 🧪 **Testing**

### **Manual Testing**
1. **User Registration**: Test account creation with various data
2. **Authentication**: Test login/logout functionality
3. **Event Registration**: Test event signup process
4. **Admin Functions**: Test dashboard and management features
5. **Security**: Test authentication and authorization
6. **Responsive Design**: Test on different screen sizes

### **Database Testing**
- Test all CRUD operations
- Verify foreign key constraints
- Test data validation
- Performance testing with sample data

## 🚀 **Deployment**

### **Production Checklist**
- [ ] Set NODE_ENV=production
- [ ] Configure production database
- [ ] Set secure JWT secrets
- [ ] Configure HTTPS
- [ ] Set up process management (PM2)
- [ ] Configure reverse proxy (Nginx)
- [ ] Set up monitoring and logging
- [ ] Configure backup strategy

### **Recommended Production Setup**
```bash
# Install PM2 for process management
npm install -g pm2

# Start application with PM2
pm2 start server.js --name "yoga-club-nitk"

# Save PM2 configuration
pm2 save
pm2 startup
```

## 🔍 **Monitoring & Logging**

### **Server Logs**
- Authentication events
- API requests and responses
- Error tracking
- Performance metrics
- Security events

### **Admin Logs**
- All administrative actions
- User management activities
- Event and webinar modifications
- System configuration changes

## 🛠️ **Maintenance**

### **Regular Tasks**
- Database backup and optimization
- Security updates
- Performance monitoring
- Log rotation
- User data cleanup

### **Performance Optimization**
- Database query optimization
- Image compression
- Code minification
- CDN implementation
- Caching strategies

## 🤝 **Contributing**

### **Development Guidelines**
- Follow ES6+ JavaScript standards
- Use consistent code formatting
- Write descriptive commit messages
- Test all changes thoroughly
- Update documentation

### **Code Style**
- Use camelCase for JavaScript variables
- Use kebab-case for CSS classes
- Add comments for complex logic
- Follow RESTful API conventions

## 📈 **Future Enhancements**

### **Planned Features**
- 📱 Mobile app development
- 🔔 Push notifications
- 💳 Payment gateway integration
- 📧 Advanced email marketing
- 📊 Advanced analytics
- 🎥 Video streaming integration
- 🌐 Multi-language support
- 📱 PWA (Progressive Web App)

### **Scalability Improvements**
- Redis caching implementation
- Database sharding
- Microservices architecture
- Load balancing
- CDN integration

## 🆘 **Support & Troubleshooting**

### **Common Issues**
1. **Database Connection**: Check credentials and server status
2. **Authentication Errors**: Verify JWT secret configuration
3. **Video Loading**: Check YouTube embed policies
4. **Permission Issues**: Verify user roles and permissions

### **Getting Help**
- Check the error logs in the console
- Verify environment configuration
- Test database connectivity
- Contact the development team

## 📝 **Version History**

- **v2.0.0** - Full-stack implementation with MySQL and authentication
- **v1.0.0** - Initial frontend implementation

## 📄 **License**

This project is licensed under the MIT License. See the LICENSE file for details.

## 👨‍💻 **Development Team**

**Yoga Club NITK Development Team**
- Full-stack development
- UI/UX design
- Database architecture
- Security implementation

---

**🧘‍♀️ Built with ❤️ for the Yoga Community at NITK**

This comprehensive system provides everything needed to manage a modern yoga club with professional features, security, and scalability. The combination of beautiful design and robust functionality makes it the perfect solution for educational institutions and yoga communities.