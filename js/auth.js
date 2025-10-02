// Authentication Module for Yoga Club NITK
class AuthManager {
    constructor() {
        this.apiBaseUrl = 'http://localhost:3000/api';
        this.token = localStorage.getItem('authToken');
        this.user = this.loadUser();
        this.init();
    }

    init() {
        // Auto-login check on page load
        if (this.token) {
            this.verifyToken();
        }
        this.updateUI();
    }

    // Load user from localStorage
    loadUser() {
        const userData = localStorage.getItem('userData');
        return userData ? JSON.parse(userData) : null;
    }

    // Save user to localStorage
    saveUser(user) {
        localStorage.setItem('userData', JSON.stringify(user));
        this.user = user;
    }

    // Clear user data
    clearUser() {
        localStorage.removeItem('authToken');
        localStorage.removeItem('userData');
        this.token = null;
        this.user = null;
    }

    // Verify token validity
    async verifyToken() {
        try {
            const response = await this.makeAuthenticatedRequest('/auth/me');
            if (response.ok) {
                const data = await response.json();
                this.saveUser(data.user);
                return true;
            } else {
                this.clearUser();
                return false;
            }
        } catch (error) {
            console.error('Token verification failed:', error);
            this.clearUser();
            return false;
        }
    }

    // Make authenticated API request
    async makeAuthenticatedRequest(endpoint, options = {}) {
        const headers = {
            'Content-Type': 'application/json',
            ...options.headers
        };

        if (this.token) {
            headers['Authorization'] = `Bearer ${this.token}`;
        }

        return fetch(`${this.apiBaseUrl}${endpoint}`, {
            ...options,
            headers
        });
    }

    // Register new user
    async register(userData) {
        try {
            const response = await fetch(`${this.apiBaseUrl}/auth/register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(userData)
            });

            const data = await response.json();

            if (response.ok) {
                this.token = data.token;
                localStorage.setItem('authToken', this.token);
                this.saveUser(data.user);
                this.updateUI();
                return { success: true, data };
            } else {
                return { success: false, error: data.error || 'Registration failed' };
            }
        } catch (error) {
            console.error('Registration error:', error);
            return { success: false, error: 'Network error occurred' };
        }
    }

    // Login user
    async login(email, password) {
        try {
            const response = await fetch(`${this.apiBaseUrl}/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (response.ok) {
                this.token = data.token;
                localStorage.setItem('authToken', this.token);
                this.saveUser(data.user);
                this.updateUI();
                return { success: true, data };
            } else {
                return { success: false, error: data.error || 'Login failed' };
            }
        } catch (error) {
            console.error('Login error:', error);
            return { success: false, error: 'Network error occurred' };
        }
    }

    // Logout user
    logout() {
        this.clearUser();
        this.updateUI();
        // Redirect to home
        window.location.hash = '#home';
        // Reload page to reset state
        window.location.reload();
    }

    // Check if user is authenticated
    isAuthenticated() {
        return !!this.token && !!this.user;
    }

    // Check if user is admin
    isAdmin() {
        return this.user && this.user.role === 'admin';
    }

    // Update UI based on authentication status
    updateUI() {
        const authButtons = document.querySelector('.auth-buttons');
        const userInfo = document.querySelector('.user-info');
        const adminPanel = document.querySelector('.admin-panel');

        if (!authButtons) return; // UI not ready yet

        if (this.isAuthenticated()) {
            // Show user info, hide auth buttons
            authButtons.style.display = 'none';
            if (userInfo) {
                userInfo.style.display = 'flex';
                const userName = userInfo.querySelector('.user-name');
                const userRole = userInfo.querySelector('.user-role');
                if (userName) userName.textContent = this.user.full_name || this.user.username;
                if (userRole && this.user.role) {
                    userRole.textContent = this.user.role.charAt(0).toUpperCase() + this.user.role.slice(1);
                    userRole.style.display = 'inline';
                }
            }

            // Show admin panel if admin
            if (adminPanel && this.isAdmin()) {
                adminPanel.style.display = 'block';
            }
        } else {
            // Show auth buttons, hide user info
            authButtons.style.display = 'flex';
            if (userInfo) userInfo.style.display = 'none';
            if (adminPanel) adminPanel.style.display = 'none';
        }
    }

    // Register for event
    async registerForEvent(eventId, registrationData) {
        if (!this.isAuthenticated()) {
            return { success: false, error: 'Please login to register for events' };
        }

        try {
            const response = await this.makeAuthenticatedRequest(`/events/${eventId}/register`, {
                method: 'POST',
                body: JSON.stringify(registrationData)
            });

            const data = await response.json();
            return response.ok ? 
                { success: true, data } : 
                { success: false, error: data.error || 'Registration failed' };
        } catch (error) {
            console.error('Event registration error:', error);
            return { success: false, error: 'Network error occurred' };
        }
    }

    // Register for webinar
    async registerForWebinar(webinarId, registrationData) {
        if (!this.isAuthenticated()) {
            return { success: false, error: 'Please login to register for webinars' };
        }

        try {
            const response = await this.makeAuthenticatedRequest(`/webinars/${webinarId}/register`, {
                method: 'POST',
                body: JSON.stringify(registrationData)
            });

            const data = await response.json();
            return response.ok ? 
                { success: true, data } : 
                { success: false, error: data.error || 'Registration failed' };
        } catch (error) {
            console.error('Webinar registration error:', error);
            return { success: false, error: 'Network error occurred' };
        }
    }

    // Fetch dashboard stats (admin only)
    async getDashboardStats() {
        if (!this.isAdmin()) {
            return { success: false, error: 'Admin access required' };
        }

        try {
            const response = await this.makeAuthenticatedRequest('/admin/stats');
            const data = await response.json();
            return response.ok ? 
                { success: true, data } : 
                { success: false, error: data.error || 'Failed to fetch stats' };
        } catch (error) {
            console.error('Dashboard stats error:', error);
            return { success: false, error: 'Network error occurred' };
        }
    }

    // Create event (admin only)
    async createEvent(eventData) {
        if (!this.isAdmin()) {
            return { success: false, error: 'Admin access required' };
        }

        try {
            const response = await this.makeAuthenticatedRequest('/events', {
                method: 'POST',
                body: JSON.stringify(eventData)
            });

            const data = await response.json();
            return response.ok ? 
                { success: true, data } : 
                { success: false, error: data.error || 'Failed to create event' };
        } catch (error) {
            console.error('Create event error:', error);
            return { success: false, error: 'Network error occurred' };
        }
    }

    // Create webinar (admin only)
    async createWebinar(webinarData) {
        if (!this.isAdmin()) {
            return { success: false, error: 'Admin access required' };
        }

        try {
            const response = await this.makeAuthenticatedRequest('/webinars', {
                method: 'POST',
                body: JSON.stringify(webinarData)
            });

            const data = await response.json();
            return response.ok ? 
                { success: true, data } : 
                { success: false, error: data.error || 'Failed to create webinar' };
        } catch (error) {
            console.error('Create webinar error:', error);
            return { success: false, error: 'Network error occurred' };
        }
    }

    // Get all registrations (admin only)
    async getRegistrations() {
        if (!this.isAdmin()) {
            return { success: false, error: 'Admin access required' };
        }

        try {
            const response = await this.makeAuthenticatedRequest('/admin/registrations');
            const data = await response.json();
            return response.ok ? 
                { success: true, data } : 
                { success: false, error: data.error || 'Failed to fetch registrations' };
        } catch (error) {
            console.error('Get registrations error:', error);
            return { success: false, error: 'Network error occurred' };
        }
    }
}

// Initialize authentication manager
window.authManager = new AuthManager();