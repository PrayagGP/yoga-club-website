-- Database Verification Script for Yoga Club NITK
-- This script displays all the data in the created database

USE yoga_club_nitk;

-- Show database structure
SELECT 'DATABASE TABLES' as Info;
SHOW TABLES;

-- Show all users
SELECT '=== USERS ===' as Info;
SELECT id, username, email, full_name, phone, role, experience_level, created_at FROM users;

-- Show all events
SELECT '=== EVENTS ===' as Info;
SELECT id, title, event_type, start_date, end_date, location, max_participants, current_participants, registration_fee, status FROM events;

-- Show all webinars
SELECT '=== WEBINARS ===' as Info;
SELECT id, title, webinar_type, session_date, session_time, duration_minutes, max_participants, current_participants, instructor_name FROM webinars;

-- Show event registrations with user details
SELECT '=== EVENT REGISTRATIONS ===' as Info;
SELECT 
    er.id,
    e.title as event_title,
    u.full_name as user_name,
    er.experience_level,
    er.special_requirements,
    er.registration_date
FROM event_registrations er
JOIN events e ON er.event_id = e.id
JOIN users u ON er.user_id = u.id
ORDER BY er.registration_date DESC;

-- Show webinar registrations with user details
SELECT '=== WEBINAR REGISTRATIONS ===' as Info;
SELECT 
    wr.id,
    w.title as webinar_title,
    u.full_name as user_name,
    wr.timezone,
    wr.questions_topics,
    wr.registration_date
FROM webinar_registrations wr
JOIN webinars w ON wr.webinar_id = w.id
JOIN users u ON wr.user_id = u.id
ORDER BY wr.registration_date DESC;

-- Show contact messages
SELECT '=== CONTACT MESSAGES ===' as Info;
SELECT id, name, email, LEFT(message, 50) as message_preview, status, created_at FROM contact_messages;

-- Show database statistics
SELECT '=== DATABASE STATISTICS ===' as Info;
SELECT 
    (SELECT COUNT(*) FROM users) as total_users,
    (SELECT COUNT(*) FROM users WHERE role = 'admin') as admin_users,
    (SELECT COUNT(*) FROM events) as total_events,
    (SELECT COUNT(*) FROM webinars) as total_webinars,
    (SELECT COUNT(*) FROM event_registrations) as event_registrations,
    (SELECT COUNT(*) FROM webinar_registrations) as webinar_registrations,
    (SELECT COUNT(*) FROM contact_messages) as contact_messages;