const Match = require('../models/Match');
const User = require('../models/User');

// Create a match between two students (manual)
exports.createMatch = async (req, res) => {
  try {
    const { student1Id, student2Id, matchType = 'manual' } = req.body;
    const matchedBy = req.user.userId;

    // Validate students exist and are students
    const student1 = await User.findById(student1Id);
    const student2 = await User.findById(student2Id);

    if (!student1 || student1.userType !== 'student') {
      return res.status(400).json({ message: 'Geçersiz öğrenci 1' });
    }
    if (!student2 || student2.userType !== 'student') {
      return res.status(400).json({ message: 'Geçersiz öğrenci 2' });
    }
    if (student1Id === student2Id) {
      return res.status(400).json({ message: 'Aynı öğrenci eşleştirilemez' });
    }

    // Check if match already exists
    const existingMatch = await Match.findOne({
      $or: [
        { student1: student1Id, student2: student2Id },
        { student1: student2Id, student2: student1Id }
      ]
    });

    if (existingMatch) {
      return res.status(400).json({ message: 'Bu öğrenciler zaten eşleştirilmiş' });
    }

    // Calculate match score
    const matchScore = calculateMatchScore(student1, student2);

    const match = new Match({
      student1: student1Id,
      student2: student2Id,
      matchedBy,
      matchType,
      status: 'pending',
      matchScore
    });

    await match.save();
    await match.populate('student1 student2 matchedBy');

    res.status(201).json({ message: 'Eşleşme oluşturuldu', match });
  } catch (error) {
    res.status(500).json({ message: 'Sunucu hatası', error: error.message });
  }
};

// Automatic matching algorithm
exports.automaticMatch = async (req, res) => {
  try {
    const { studentId } = req.body;
    const matchedBy = req.user.userId;

    const student = await User.findById(studentId);
    if (!student || student.userType !== 'student') {
      return res.status(400).json({ message: 'Geçersiz öğrenci' });
    }

    // Check if already matched
    const existingMatch = await Match.findOne({
      $or: [
        { student1: studentId, status: { $in: ['pending', 'active'] } },
        { student2: studentId, status: { $in: ['pending', 'active'] } }
      ]
    });

    if (existingMatch) {
      return res.status(400).json({ message: 'Bu öğrenci zaten eşleştirilmiş' });
    }

    // Find best match
    const candidates = await User.find({
      userType: 'student',
      _id: { $ne: studentId },
      isApproved: true,
      learningLanguage: student.nativeLanguage,
      nativeLanguage: student.learningLanguage
    });

    if (candidates.length === 0) {
      return res.status(404).json({ message: 'Uygun eşleşme bulunamadı' });
    }

    // Score all candidates
    const scoredCandidates = candidates.map(candidate => ({
      candidate,
      score: calculateMatchScore(student, candidate)
    }));

    // Sort by score and get best match
    scoredCandidates.sort((a, b) => b.score - a.score);
    const bestMatch = scoredCandidates[0].candidate;

    // Create match
    const match = new Match({
      student1: studentId,
      student2: bestMatch._id,
      matchedBy,
      matchType: 'automatic',
      status: 'pending',
      matchScore: scoredCandidates[0].score
    });

    await match.save();
    await match.populate('student1 student2 matchedBy');

    res.status(201).json({ message: 'Otomatik eşleşme oluşturuldu', match });
  } catch (error) {
    res.status(500).json({ message: 'Sunucu hatası', error: error.message });
  }
};

// Calculate match score between two students
function calculateMatchScore(student1, student2) {
  let score = 0;

  // Language compatibility (most important)
  if (student1.learningLanguage === student2.nativeLanguage &&
      student2.learningLanguage === student1.nativeLanguage) {
    score += 50;
  }

  // Language level compatibility
  if (student1.languageLevel === student2.languageLevel) {
    score += 20;
  }

  // Common interests
  if (student1.interests && student2.interests) {
    const commonInterests = student1.interests.filter(interest =>
      student2.interests.includes(interest)
    );
    score += commonInterests.length * 10;
  }

  // Age proximity (within 3 years)
  if (student1.age && student2.age) {
    const ageDiff = Math.abs(student1.age - student2.age);
    if (ageDiff <= 3) {
      score += 20;
    } else if (ageDiff <= 5) {
      score += 10;
    }
  }

  return score;
}

// Get matches for a user
exports.getMatches = async (req, res) => {
  try {
    const userId = req.user.userId;
    const user = await User.findById(userId);

    let matches;
    if (user.userType === 'student') {
      matches = await Match.find({
        $or: [
          { student1: userId },
          { student2: userId }
        ]
      }).populate('student1 student2 matchedBy');
    } else {
      matches = await Match.find().populate('student1 student2 matchedBy');
    }

    res.json(matches);
  } catch (error) {
    res.status(500).json({ message: 'Sunucu hatası', error: error.message });
  }
};

// Update match status
exports.updateMatchStatus = async (req, res) => {
  try {
    const { matchId } = req.params;
    const { status } = req.body;

    const match = await Match.findByIdAndUpdate(
      matchId,
      { status },
      { new: true }
    ).populate('student1 student2 matchedBy');

    if (!match) {
      return res.status(404).json({ message: 'Eşleşme bulunamadı' });
    }

    res.json({ message: 'Eşleşme durumu güncellendi', match });
  } catch (error) {
    res.status(500).json({ message: 'Sunucu hatası', error: error.message });
  }
};
