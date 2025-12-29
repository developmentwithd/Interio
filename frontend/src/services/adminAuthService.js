import axios from 'axios';

// Update the base URL to match your backend structure
const API_URL = 'http://localhost:8000/api';

// Add axios interceptor for logging
axios.interceptors.request.use(request => {
  console.log('Starting Request:', request);
  return request;
});

axios.interceptors.response.use(
  response => {
    console.log('Response:', response);
    return response;
  },
  error => {
    console.error('Response Error:', error);
    return Promise.reject(error);
  }
);

export const adminAuthService = {
  // Admin Login
  login: async (email, password) => {
    try {
      console.log('Attempting admin login for:', email);
      const response = await axios.post(`${API_URL}/auth/admin/login`, {
        email,
        password
      });
      
      console.log('Login response received:', response.data);
      
      if (response.data.token) {
        localStorage.setItem('adminToken', response.data.token);
        localStorage.setItem('adminUser', JSON.stringify(response.data.admin));
        console.log('Admin token and user data stored in localStorage');
        return response.data;
      } else {
        console.error('No token in response:', response.data);
        throw new Error('Invalid response from server');
      }
    } catch (error) {
      console.error('Login error details:', {
        status: error.response?.status,
        data: error.response?.data,
        message: error.message
      });
      throw error.response?.data || { message: 'An error occurred during login' };
    }
  },

  // Register new admin (only accessible by existing admins)
  registerAdmin: async (adminData) => {
    try {
      const token = localStorage.getItem('adminToken');
      if (!token) {
        throw new Error('No authentication token found');
      }

      const response = await axios.post(
        `${API_URL}/auth/admin/register`,
        adminData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      return response.data;
    } catch (error) {
      console.error('Admin registration error:', error.response?.data || error.message);
      throw error.response?.data || { message: 'An error occurred while registering admin' };
    }
  },

  // Update Admin Password
  updatePassword: async (email, currentPassword, newPassword) => {
    try {
      const token = localStorage.getItem('adminToken');
      if (!token) {
        throw new Error('No authentication token found');
      }

      const response = await axios.put(
        `${API_URL}/auth/admin/password`,
        {
          email,
          currentPassword,
          newPassword
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      return response.data;
    } catch (error) {
      console.error('Password update error:', error.response?.data || error.message);
      throw error.response?.data || { message: 'An error occurred while updating password' };
    }
  },

  // Logout
  logout: () => {
    console.log('Logging out admin user');
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
  },

  // Get current admin
  getCurrentAdmin: () => {
    const adminStr = localStorage.getItem('adminUser');
    if (adminStr) {
      try {
        return JSON.parse(adminStr);
      } catch (error) {
        console.error('Error parsing admin user data:', error);
        return null;
      }
    }
    return null;
  },

  // Check if admin is logged in
  isLoggedIn: () => {
    const token = localStorage.getItem('adminToken');
    return !!token;
  }
}; 