const jwt = require('jsonwebtoken');
const User = require('../../models/User');
const config = require('../../config/config');
const { errorResponse } = require('../../utils/response');

exports.protect = async (req, res, next) => {
  try {
    let token;

    if (req.cookies && req.cookies.token) {
      token = req.cookies.token;
      console.log('Token extracted from cookie successfully');
    } else {
      console.log('No token found in cookies');
    }

    if (!token) {
      console.log('No token found in request');
      return errorResponse(res, 'Not authorized, no token provided', 401);
    }

    try {
      // Check if JWT secret is configured
      if (!config.jwt.secret) {
        console.error('JWT_SECRET is not configured');
        return errorResponse(res, 'Server configuration error', 500);
      }

      // Verify token
      const decoded = jwt.verify(token, config.jwt.secret);
      console.log('Token verified successfully, user ID:', decoded.id);
      
      // Get user from token
      req.user = await User.findById(decoded.id);
      
      if (!req.user) {
        console.log('User not found for ID:', decoded.id);
        return errorResponse(res, 'User not found', 404);
      }

      console.log('User authenticated successfully:', req.user.username);
      next();
    } catch (error) {
      console.error('Token verification error:', error.message);
      if (error.name === 'JsonWebTokenError') {
        return errorResponse(res, 'Invalid token', 401);
      } else if (error.name === 'TokenExpiredError') {
        return errorResponse(res, 'Token expired', 401);
      }
      return errorResponse(res, 'Not authorized to access this route', 401);
    }
  } catch (error) {
    console.error('Auth middleware error:', error);
    next(error);
  }
};
