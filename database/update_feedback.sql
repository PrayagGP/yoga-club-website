-- Update script to add feedback table to existing database
-- Run this script to add the feedback functionality to an existing yoga_club_nitk database

USE yoga_club_nitk;

-- Check if feedback table already exists, create if not
CREATE TABLE IF NOT EXISTS feedback (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    phone VARCHAR(15),
    subject ENUM('general', 'membership', 'events', 'feedback', 'complaint', 'suggestion', 'other') NOT NULL,
    message TEXT NOT NULL,
    status ENUM('new', 'in_progress', 'resolved', 'closed') DEFAULT 'new',
    priority ENUM('low', 'medium', 'high', 'urgent') DEFAULT 'medium',
    assigned_to INT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    resolved_at TIMESTAMP NULL,
    admin_notes TEXT,
    FOREIGN KEY (assigned_to) REFERENCES users(id) ON DELETE SET NULL
);

-- Add indexes for better performance
CREATE INDEX IF NOT EXISTS idx_feedback_status ON feedback(status);
CREATE INDEX IF NOT EXISTS idx_feedback_subject ON feedback(subject);
CREATE INDEX IF NOT EXISTS idx_feedback_priority ON feedback(priority);
CREATE INDEX IF NOT EXISTS idx_feedback_created ON feedback(created_at);

-- Insert some sample feedback data for testing
INSERT IGNORE INTO feedback (name, email, phone, subject, message, status, priority) VALUES
('John Doe', 'john@example.com', '+91 9876543210', 'feedback', 'Great yoga classes! Really enjoyed the morning session.', 'new', 'low'),
('Jane Smith', 'jane@example.com', NULL, 'complaint', 'The website was down during registration for the workshop.', 'new', 'high'),
('Alice Johnson', 'alice@example.com', '+91 8765432109', 'suggestion', 'It would be great to have more evening classes for working professionals.', 'new', 'low'),
('Bob Wilson', 'bob@example.com', NULL, 'events', 'When will the next yoga retreat be organized?', 'new', 'medium'),
('Charlie Brown', 'charlie@example.com', '+91 7654321098', 'membership', 'I would like to know about annual membership benefits.', 'in_progress', 'medium');

SELECT 'Feedback table created successfully and sample data inserted!' as Status;