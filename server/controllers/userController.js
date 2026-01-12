const prisma = require('../lib/prisma');

// Get user profile
exports.getProfile = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.userId },
      select: {
        id: true,
        name: true,
        email: true,
        userType: true,
        isApproved: true,
        age: true,
        country: true,
        interests: true,
        learningLanguage: true,
        languageLevel: true,
        nativeLanguage: true,
        grade: true,
        schoolId: true,
        school: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        bio: true,
        profileImage: true,
        address: true,
        phone: true,
        website: true,
        description: true,
        createdAt: true,
        updatedAt: true
      }
    });

    if (!user) {
      return res.status(404).json({ message: 'Kullanıcı bulunamadı' });
    }

    // Convert enums to lowercase for frontend
    const userResponse = {
      ...user,
      userType: user.userType.toLowerCase(),
      languageLevel: user.languageLevel?.toLowerCase()
    };

    res.json(userResponse);
  } catch (error) {
    res.status(500).json({ message: 'Sunucu hatası', error: error.message });
  }
};

// Update user profile
exports.updateProfile = async (req, res) => {
  try {
    const { name, email } = req.body;
    const user = await prisma.user.update({
      where: { id: req.user.userId },
      data: { name, email: email?.toLowerCase() },
      select: {
        id: true,
        name: true,
        email: true,
        userType: true
      }
    });

    if (!user) {
      return res.status(404).json({ message: 'Kullanıcı bulunamadı' });
    }

    res.json({ message: 'Profil güncellendi', user: { ...user, userType: user.userType.toLowerCase() } });
  } catch (error) {
    res.status(500).json({ message: 'Sunucu hatası', error: error.message });
  }
};

// Get all users (Admin only)
exports.getAllUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        userType: true,
        isApproved: true,
        createdAt: true
      }
    });

    const usersResponse = users.map(user => ({
      ...user,
      userType: user.userType.toLowerCase()
    }));

    res.json(usersResponse);
  } catch (error) {
    res.status(500).json({ message: 'Sunucu hatası', error: error.message });
  }
};
