const jwt = require('jsonwebtoken');
const prisma = require('../lib/prisma');

const authMiddleware = async (req, res, next) => {
  try {
    // Get token from header
    const token = req.header('Authorization')?.replace('Bearer ', '');

    if (!token) {
      return res.status(401).json({ message: 'Yetkilendirme hatası: Token bulunamadı' });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Get user from token
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: {
        id: true,
        userType: true,
        isApproved: true
      }
    });
    
    if (!user) {
      return res.status(401).json({ message: 'Yetkilendirme hatası: Kullanıcı bulunamadı' });
    }

    // Attach user to request
    req.user = {
      userId: user.id,
      userType: user.userType
    };

    next();
  } catch (error) {
    res.status(401).json({ message: 'Yetkilendirme hatası: Geçersiz token' });
  }
};

module.exports = authMiddleware;
