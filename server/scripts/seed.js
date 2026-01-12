const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const User = require('../models/User');
const Match = require('../models/Match');
const Activity = require('../models/Activity');
const Project = require('../models/Project');

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('MongoDB bağlandı');
  } catch (error) {
    console.error('MongoDB bağlantı hatası:', error);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Match.deleteMany({});
    await Activity.deleteMany({});
    await Project.deleteMany({});

    console.log('Mevcut veriler temizlendi');

    // Create admin
    const adminPassword = await bcrypt.hash('admin123', 10);
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@dostlukormanlari.com',
      password: adminPassword,
      userType: 'admin',
      isApproved: true
    });
    console.log('Admin oluşturuldu');

    // Create schools
    const school1Password = await bcrypt.hash('school123', 10);
    const school1 = await User.create({
      name: 'İstanbul Lisesi',
      email: 'istanbul@school.com',
      password: school1Password,
      userType: 'school',
      isApproved: true,
      address: 'İstanbul, Türkiye',
      phone: '+90 212 123 4567',
      website: 'https://istanbullisesi.edu.tr',
      description: 'İstanbul\'da bulunan örnek bir lise'
    });

    const school2Password = await bcrypt.hash('school123', 10);
    const school2 = await User.create({
      name: 'Ankara Koleji',
      email: 'ankara@school.com',
      password: school2Password,
      userType: 'school',
      isApproved: true,
      address: 'Ankara, Türkiye',
      phone: '+90 312 123 4567',
      website: 'https://ankarakoleji.edu.tr',
      description: 'Ankara\'da bulunan örnek bir kolej'
    });
    console.log('Okullar oluşturuldu');

    // Create students
    const students = [];
    const studentData = [
      {
        name: 'Ahmet Yılmaz',
        email: 'ahmet@student.com',
        age: 16,
        country: 'Türkiye',
        nativeLanguage: 'Türkçe',
        learningLanguage: 'İngilizce',
        languageLevel: 'intermediate',
        grade: '10. Sınıf',
        interests: ['müzik', 'spor', 'teknoloji'],
        bio: 'Merhaba, ben Ahmet. İngilizce öğrenmeyi seviyorum.',
        school: school1._id
      },
      {
        name: 'John Smith',
        email: 'john@student.com',
        age: 17,
        country: 'USA',
        nativeLanguage: 'İngilizce',
        learningLanguage: 'Türkçe',
        languageLevel: 'beginner',
        grade: '11. Sınıf',
        interests: ['müzik', 'spor', 'sanat'],
        bio: 'Hello, I am John. I want to learn Turkish.',
        school: school2._id
      },
      {
        name: 'Maria Garcia',
        email: 'maria@student.com',
        age: 15,
        country: 'Spain',
        nativeLanguage: 'İspanyolca',
        learningLanguage: 'Türkçe',
        languageLevel: 'beginner',
        grade: '9. Sınıf',
        interests: ['sanat', 'edebiyat', 'müzik'],
        bio: 'Hola, soy Maria. Quiero aprender turco.',
        school: school2._id
      },
      {
        name: 'Ayşe Demir',
        email: 'ayse@student.com',
        age: 16,
        country: 'Türkiye',
        nativeLanguage: 'Türkçe',
        learningLanguage: 'İspanyolca',
        languageLevel: 'beginner',
        grade: '10. Sınıf',
        interests: ['sanat', 'edebiyat', 'dil'],
        bio: 'Merhaba, ben Ayşe. İspanyolca öğrenmek istiyorum.',
        school: school1._id
      }
    ];

    for (const data of studentData) {
      const password = await bcrypt.hash('student123', 10);
      const student = await User.create({
        ...data,
        email: data.email,
        password,
        userType: 'student',
        isApproved: true
      });
      students.push(student);
    }
    console.log('Öğrenciler oluşturuldu');

    // Create matches
    const match1 = await Match.create({
      student1: students[0]._id, // Ahmet
      student2: students[1]._id, // John
      matchedBy: admin._id,
      matchType: 'automatic',
      status: 'active',
      matchScore: 80
    });

    const match2 = await Match.create({
      student1: students[2]._id, // Maria
      student2: students[3]._id, // Ayşe
      matchedBy: admin._id,
      matchType: 'automatic',
      status: 'active',
      matchScore: 75
    });
    console.log('Eşleşmeler oluşturuldu');

    // Create activities
    const activities = [
      {
        title: 'İlkbahar Fidan Dikim Etkinliği',
        description: 'Birlikte fidan dikerek çevreye katkıda bulunalım',
        type: 'tree_planting',
        date: new Date('2024-04-15'),
        location: 'İstanbul Belgrad Ormanı',
        createdBy: school1._id,
        participants: [students[0]._id, students[1]._id],
        status: 'upcoming'
      },
      {
        title: 'Dil Öğrenme Atölyesi',
        description: 'Birlikte dil öğrenme tekniklerini paylaşalım',
        type: 'educational',
        date: new Date('2024-04-20'),
        location: 'Online',
        createdBy: admin._id,
        participants: [students[0]._id, students[1]._id, students[2]._id, students[3]._id],
        status: 'upcoming'
      }
    ];

    for (const activity of activities) {
      await Activity.create(activity);
    }
    console.log('Etkinlikler oluşturuldu');

    // Create projects
    const projects = [
      {
        title: 'İlk Projemiz: Çevre Dostu Bir Dünya',
        description: 'Eşimle birlikte çevre hakkında bir blog yazısı yazdık',
        content: 'Bu projede, çevre bilinci hakkında düşüncelerimizi paylaştık. Fidan dikim etkinliğinden sonra bu konuda daha fazla bilgi sahibi olduk.',
        type: 'blog',
        images: [],
        videos: [],
        createdBy: students[0]._id,
        match: match1._id,
        status: 'approved',
        moderatedBy: admin._id,
        moderatedAt: new Date()
      }
    ];

    for (const project of projects) {
      await Project.create(project);
    }
    console.log('Projeler oluşturuldu');

    console.log('\n=== Seed Verileri Başarıyla Oluşturuldu ===');
    console.log('\nGiriş Bilgileri:');
    console.log('Admin: admin@dostlukormanlari.com / admin123');
    console.log('Okul 1: istanbul@school.com / school123');
    console.log('Okul 2: ankara@school.com / school123');
    console.log('Öğrenci 1: ahmet@student.com / student123');
    console.log('Öğrenci 2: john@student.com / student123');
    console.log('Öğrenci 3: maria@student.com / student123');
    console.log('Öğrenci 4: ayse@student.com / student123');

    process.exit(0);
  } catch (error) {
    console.error('Seed hatası:', error);
    process.exit(1);
  }
};

connectDB().then(() => {
  seedData();
});
