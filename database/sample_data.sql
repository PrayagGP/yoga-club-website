-- Sample data for Yoga Club NITK database
USE yoga_club_nitk;

-- Insert admin and sample users
-- Note: Passwords are hashed using bcrypt (password: "admin123" for admin, "user123" for users)
INSERT INTO users (username, email, password_hash, full_name, phone, role, experience_level) VALUES
('admin', 'admin@nitk.edu.in', '$2b$10$rHc9p8K9VPZzk6YxZ1xMKOGvP7L8k3C2M5Q6L9P4K7H2V6R8N9B1E', 'Admin User', '+91-9876543210', 'admin', 'advanced'),
('priya_sharma', 'priya.sharma@nitk.edu.in', '$2b$10$rHc9p8K9VPZzk6YxZ1xMKOGvP7L8k3C2M5Q6L9P4K7H2V6R8N9B1E', 'Priya Sharma', '+91-9876543211', 'user', 'intermediate'),
('arjun_patel', 'arjun.patel@nitk.edu.in', '$2b$10$rHc9p8K9VPZzk6YxZ1xMKOGvP7L8k3C2M5Q6L9P4K7H2V6R8N9B1E', 'Arjun Patel', '+91-9876543212', 'user', 'advanced'),
('sneha_reddy', 'sneha.reddy@nitk.edu.in', '$2b$10$rHc9p8K9VPZzk6YxZ1xMKOGvP7L8k3C2M5Q6L9P4K7H2V6R8N9B1E', 'Sneha Reddy', '+91-9876543213', 'user', 'beginner'),
('rohit_kumar', 'rohit.kumar@nitk.edu.in', '$2b$10$rHc9p8K9VPZzk6YxZ1xMKOGvP7L8k3C2M5Q6L9P4K7H2V6R8N9B1E', 'Rohit Kumar', '+91-9876543214', 'user', 'intermediate'),
('kavya_nair', 'kavya.nair@nitk.edu.in', '$2b$10$rHc9p8K9VPZzk6YxZ1xMKOGvP7L8k3C2M5Q6L9P4K7H2V6R8N9B1E', 'Kavya Nair', '+91-9876543215', 'user', 'beginner');

-- Insert sample events
INSERT INTO events (title, description, event_type, start_date, end_date, start_time, end_time, location, max_participants, registration_fee, requirements, created_by) VALUES
('NITK Yoga Workshop', 'Join us for an intensive 3-day yoga workshop focusing on advanced poses and meditation techniques. Learn from experienced instructors and connect with fellow practitioners.', 'workshop', '2024-03-15', '2024-03-17', '09:00:00', '17:00:00', 'NITK Campus, Surathkal', 30, 500.00, 'Basic yoga experience preferred. Bring yoga mat and comfortable clothes.', 1),
('Wellness Retreat', 'A peaceful weekend retreat combining yoga, meditation, and mindfulness practices in nature. Escape the city and rejuvenate your mind and body.', 'retreat', '2024-04-05', '2024-04-07', '06:00:00', '18:00:00', 'Coorg Hills Resort', 25, 2500.00, 'All levels welcome. Accommodation and meals included.', 1),
('200-Hour Teacher Training', '200-hour yoga teacher training certification program for aspiring instructors. Comprehensive curriculum covering asanas, philosophy, and teaching methodology.', 'training', '2024-05-01', '2024-06-26', '08:00:00', '16:00:00', 'NITK Yoga Studio', 15, 15000.00, 'Minimum 6 months of regular yoga practice required.', 1),
('Stress Management Seminar', 'Learn effective stress management techniques through yoga and meditation. Perfect for students and professionals dealing with academic or work pressure.', 'seminar', '2024-03-25', '2024-03-25', '14:00:00', '17:00:00', 'NITK Auditorium', 100, 0.00, 'Open to all NITK students and faculty.', 1);

-- Insert sample webinars
INSERT INTO webinars (title, description, webinar_type, session_date, session_time, duration_minutes, meeting_link, max_participants, instructor_name, instructor_bio, created_by) VALUES
('Morning Meditation Session', 'Start your day with guided meditation and breathing exercises. Perfect for beginners and experienced practitioners alike.', 'live', '2024-03-20', '07:00:00', 45, 'https://meet.google.com/morning-meditation', 50, 'Dr. Sunita Patel', 'Certified meditation instructor with 15 years of experience in mindfulness practices.', 1),
('Yoga Philosophy Series - Part 1', 'Deep dive into ancient yoga philosophy and its modern applications. Understanding the Eight Limbs of Yoga and their relevance today.', 'series', '2024-03-23', '18:00:00', 90, 'https://meet.google.com/yoga-philosophy-1', 75, 'Prof. Rajesh Kumar', 'Sanskrit scholar and yoga philosopher, author of several books on yoga traditions.', 1),
('Power Yoga for Athletes', 'High-intensity yoga session designed specifically for athletes and fitness enthusiasts. Build strength, flexibility, and mental focus.', 'live', '2024-03-27', '17:30:00', 60, 'https://meet.google.com/power-yoga', 40, 'Fitness Coach Meera Shah', 'Former national athlete turned yoga instructor, specializing in sports yoga.', 1),
('Restorative Yoga & Sleep', 'Gentle restorative poses and relaxation techniques to improve sleep quality. Perfect evening session for better rest.', 'live', '2024-03-30', '20:00:00', 75, 'https://meet.google.com/restorative-sleep', 60, 'Therapist Anjali Singh', 'Yoga therapist specializing in sleep disorders and stress-related conditions.', 1);

-- Insert sample event registrations
INSERT INTO event_registrations (event_id, user_id, experience_level, special_requirements) VALUES
(1, 2, 'intermediate', 'Vegetarian meals preferred'),
(1, 3, 'advanced', 'None'),
(1, 4, 'beginner', 'First time attending workshop'),
(2, 2, 'intermediate', 'Need transportation assistance'),
(2, 5, 'intermediate', 'Dietary restrictions - no spicy food'),
(3, 3, 'advanced', 'Interested in advanced teaching techniques'),
(4, 2, 'intermediate', 'None'),
(4, 4, 'beginner', 'Student - need certificate'),
(4, 5, 'intermediate', 'None'),
(4, 6, 'beginner', 'First yoga event');

-- Insert sample webinar registrations
INSERT INTO webinar_registrations (webinar_id, user_id, timezone, questions_topics) VALUES
(1, 2, 'IST', 'How to maintain consistency in daily practice?'),
(1, 4, 'IST', 'Best time for meditation for beginners'),
(1, 6, 'IST', 'Dealing with restless mind during meditation'),
(2, 3, 'IST', 'Connection between philosophy and modern life'),
(2, 2, 'IST', 'How to apply yoga principles in daily routine'),
(3, 5, 'IST', 'Modifications for knee problems'),
(3, 3, 'IST', 'Combining weight training with yoga'),
(4, 4, 'IST', 'Yoga poses for better sleep'),
(4, 6, 'IST', 'Managing stress through yoga');

-- Insert sample contact messages
INSERT INTO contact_messages (name, email, message) VALUES
('Rajesh Verma', 'rajesh.verma@gmail.com', 'Hello, I am interested in joining the yoga club. Could you please provide more information about membership and class schedules?'),
('Anita Gupta', 'anita.gupta@yahoo.com', 'I would like to inquire about private yoga sessions for seniors. Do you offer customized programs for elderly practitioners?'),
('Student Query', 'student@nitk.edu.in', 'Are there any free yoga classes available for NITK students? I am a beginner and would like to start my yoga journey.');

-- Update participant counts for events and webinars
UPDATE events SET current_participants = (SELECT COUNT(*) FROM event_registrations WHERE event_id = events.id);
UPDATE webinars SET current_participants = (SELECT COUNT(*) FROM webinar_registrations WHERE webinar_id = webinars.id);