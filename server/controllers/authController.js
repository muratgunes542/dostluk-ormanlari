const prisma = require('../lib/prisma');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Helper function to convert userType string to enum
const getUserTypeEnum = (userType) => {
  const mapping = {
    'student': 'STUDENT',
    'school': 'SCHOOL',
    'admin': 'ADMIN'
  };
  return mapping[userType] || 'STUDENT';
};

// Helper function to convert languageLevel string to enum
const getLanguageLevelEnum = (level) => {
  const mapping = {
    'beginner': 'BEGINNER',
    'intermediate': 'INTERMEDIATE',
    'advanced': 'ADVANCED'
  };
  return mapping[level] || 'BEGINNER';
};

// Register user (Student or School)
exports.register = async (req, res) => {
  try {
    const { 
      name, 
      email, 
      password, 
      userType,
      // Student fields
      age,
      country,
      interests,
      learningLanguage,
      languageLevel,
      nativeLanguage,
      grade,
      school,
      bio,
      // School fields
      address,
      phone,
      website,
      description
    } = req.body;

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email: email.toLowerCase() }
    });
    
    if (existingUser) {
      return res.status(400).json({ message: 'Bu e-posta adresi zaten kullanılıyor' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user data
    const userData = {
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      userType: getUserTypeEnum(userType),
      isApproved: userType === 'admin'
    };

    if (userType === 'student') {
      userData.age = age ? parseInt(age) : null;
      userData.country = country || null;
      userData.interests = interests || [];
      userData.learningLanguage = learningLanguage || null;
      userData.languageLevel = languageLevel ? getLanguageLevelEnum(languageLevel) : null;
      userData.nativeLanguage = nativeLanguage || null;
      userData.grade = grade || null;
      userData.schoolId = school || null;
      userData.bio = bio || null;
    } else if (userType === 'school') {
      userData.address = address || null;
      userData.phone = phone || null;
      userData.website = website || null;
      userData.description = description || null;
    }

    const user = await prisma.user.create({
      data: userData
    });

    // Generate token
    const token = jwt.sign(
      { userId: user.id, userType: user.userType },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'Kullanıcı başarıyla oluşturuldu',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        userType: user.userType.toLowerCase()
      }
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ message: 'Sunucu hatası', error: error.message });
  }
};

// Login user
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase() }
    });
    
    if (!user) {
      return res.status(401).json({ message: 'Geçersiz e-posta veya şifre' });
    }

    // Check password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Geçersiz e-posta veya şifre' });
    }

    // Generate token
    const token = jwt.sign(
      { userId: user.id, userType: user.userType },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Giriş başarılı',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        userType: user.userType.toLowerCase()
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Sunucu hatası', error: error.message });
  }
};
