import { Request, Response, NextFunction } from 'express';
import jwt, { JwtPayload } from 'jsonwebtoken';

// Extend Request interface to include user
interface AuthenticatedRequest extends Request {
  user?: string | JwtPayload;
}

export const verifyToken = (req: AuthenticatedRequest, res: Response, next: NextFunction): void => {
  const authHeader = req.header('Authorization');
  
  // Check if Authorization header is present
  if (!authHeader) {
    res.status(401).json({ message: 'Vui lòng đăng nhập.' });
    return;
  }

  // Split the Bearer token and extract the token value
  const token = authHeader.split(' ')[1];
  if (!token) {
    res.status(401).json({ message: 'Phiên đăng nhập không hợp lệ.' });
    return;
  }

  try {
    // Verify the token and decode the payload
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'development-only-secret');
    req.user = decoded;  // Attach the decoded token payload to the request object
    next();  // Proceed to the next middleware or route handler
  } catch (error) {
    // Handle invalid or expired token
    res.status(401).json({ message: 'Phiên đăng nhập đã hết hạn hoặc không hợp lệ.' });
    return;
  }
};
