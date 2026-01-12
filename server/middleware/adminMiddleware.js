const prisma = require('../lib/prisma');

const adminMiddleware = async (req, res, next) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.userId },
      select: { userType: true }
    });
    
    if (!user || user.userType !== 'ADMIN') {
      return res.status(403).json({ message: 'Bu işlem için admin yetkisi gereklidir' });
    }

    next();
  } catch (error) {
    res.status(500).json({ message: 'Sunucu hatası', error: error.message });
  }
};

module.exports = adminMiddleware;
