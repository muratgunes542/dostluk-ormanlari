const Project = require('../models/Project');
const Match = require('../models/Match');
const User = require('../models/User');

// Create project
exports.createProject = async (req, res) => {
  try {
    const { title, description, content, type, images, videos, matchId } = req.body;
    const userId = req.user.userId;

    // Verify match exists and user is part of it
    const match = await Match.findById(matchId);
    if (!match) {
      return res.status(404).json({ message: 'Eşleşme bulunamadı' });
    }

    if (match.student1.toString() !== userId && match.student2.toString() !== userId) {
      return res.status(403).json({ message: 'Bu eşleşmeye erişim yetkiniz yok' });
    }

    const project = new Project({
      title,
      description,
      content,
      type: type || 'blog',
      images: images || [],
      videos: videos || [],
      createdBy: userId,
      match: matchId,
      status: 'pending'
    });

    await project.save();
    await project.populate('createdBy match');

    res.status(201).json({ message: 'Proje oluşturuldu', project });
  } catch (error) {
    res.status(500).json({ message: 'Sunucu hatası', error: error.message });
  }
};

// Get projects for a match
exports.getProjectsByMatch = async (req, res) => {
  try {
    const { matchId } = req.params;
    const userId = req.user.userId;

    // Verify match exists and user is part of it
    const match = await Match.findById(matchId);
    if (!match) {
      return res.status(404).json({ message: 'Eşleşme bulunamadı' });
    }

    if (match.student1.toString() !== userId && match.student2.toString() !== userId) {
      return res.status(403).json({ message: 'Bu eşleşmeye erişim yetkiniz yok' });
    }

    const projects = await Project.find({ match: matchId })
      .populate('createdBy match')
      .sort({ createdAt: -1 });

    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: 'Sunucu hatası', error: error.message });
  }
};

// Get all approved projects (public gallery)
exports.getApprovedProjects = async (req, res) => {
  try {
    const projects = await Project.find({ status: 'approved' })
      .populate('createdBy match')
      .sort({ createdAt: -1 });

    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: 'Sunucu hatası', error: error.message });
  }
};

// Get user's projects
exports.getUserProjects = async (req, res) => {
  try {
    const userId = req.user.userId;
    const projects = await Project.find({ createdBy: userId })
      .populate('match')
      .sort({ createdAt: -1 });

    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: 'Sunucu hatası', error: error.message });
  }
};

// Update project
exports.updateProject = async (req, res) => {
  try {
    const { projectId } = req.params;
    const userId = req.user.userId;

    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ message: 'Proje bulunamadı' });
    }

    if (project.createdBy.toString() !== userId) {
      return res.status(403).json({ message: 'Bu projeyi düzenleme yetkiniz yok' });
    }

    if (project.status === 'approved') {
      return res.status(400).json({ message: 'Onaylanmış projeler düzenlenemez' });
    }

    const updatedProject = await Project.findByIdAndUpdate(
      projectId,
      req.body,
      { new: true, runValidators: true }
    ).populate('createdBy match');

    res.json({ message: 'Proje güncellendi', project: updatedProject });
  } catch (error) {
    res.status(500).json({ message: 'Sunucu hatası', error: error.message });
  }
};

// Moderate project (Admin only)
exports.moderateProject = async (req, res) => {
  try {
    const { projectId } = req.params;
    const { status, moderationNotes } = req.body;
    const userId = req.user.userId;

    const user = await User.findById(userId);
    if (user.userType !== 'admin') {
      return res.status(403).json({ message: 'Sadece admin projeleri moderatörlük edebilir' });
    }

    const project = await Project.findByIdAndUpdate(
      projectId,
      {
        status,
        moderatedBy: userId,
        moderatedAt: new Date(),
        moderationNotes
      },
      { new: true }
    ).populate('createdBy match moderatedBy');

    if (!project) {
      return res.status(404).json({ message: 'Proje bulunamadı' });
    }

    res.json({ message: 'Proje moderatörlük edildi', project });
  } catch (error) {
    res.status(500).json({ message: 'Sunucu hatası', error: error.message });
  }
};

// Delete project
exports.deleteProject = async (req, res) => {
  try {
    const { projectId } = req.params;
    const userId = req.user.userId;

    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ message: 'Proje bulunamadı' });
    }

    const user = await User.findById(userId);
    if (project.createdBy.toString() !== userId && user.userType !== 'admin') {
      return res.status(403).json({ message: 'Bu projeyi silme yetkiniz yok' });
    }

    await Project.findByIdAndDelete(projectId);
    res.json({ message: 'Proje silindi' });
  } catch (error) {
    res.status(500).json({ message: 'Sunucu hatası', error: error.message });
  }
};
