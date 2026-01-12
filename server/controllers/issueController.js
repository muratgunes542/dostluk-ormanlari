const Issue = require('../models/Issue');
const User = require('../models/User');

// Report issue
exports.reportIssue = async (req, res) => {
  try {
    const { title, description, category, priority } = req.body;
    const reportedBy = req.user.userId;

    const issue = new Issue({
      title,
      description,
      category: category || 'other',
      priority: priority || 'medium',
      reportedBy
    });

    await issue.save();
    await issue.populate('reportedBy');

    res.status(201).json({ message: 'Sorun bildirildi', issue });
  } catch (error) {
    res.status(500).json({ message: 'Sunucu hatası', error: error.message });
  }
};

// Get user's issues
exports.getUserIssues = async (req, res) => {
  try {
    const userId = req.user.userId;
    const issues = await Issue.find({ reportedBy: userId })
      .populate('assignedTo')
      .sort({ createdAt: -1 });

    res.json(issues);
  } catch (error) {
    res.status(500).json({ message: 'Sunucu hatası', error: error.message });
  }
};

// Get all issues (Admin only)
exports.getAllIssues = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    if (user.userType !== 'admin') {
      return res.status(403).json({ message: 'Sadece admin tüm sorunları görebilir' });
    }

    const issues = await Issue.find()
      .populate('reportedBy assignedTo')
      .sort({ createdAt: -1 });

    res.json(issues);
  } catch (error) {
    res.status(500).json({ message: 'Sunucu hatası', error: error.message });
  }
};

// Update issue status (Admin only)
exports.updateIssue = async (req, res) => {
  try {
    const { issueId } = req.params;
    const { status, assignedTo, resolution } = req.body;
    const userId = req.user.userId;

    const user = await User.findById(userId);
    if (user.userType !== 'admin') {
      return res.status(403).json({ message: 'Sadece admin sorunları güncelleyebilir' });
    }

    const updateData = {};
    if (status) updateData.status = status;
    if (assignedTo) updateData.assignedTo = assignedTo;
    if (resolution) updateData.resolution = resolution;

    const issue = await Issue.findByIdAndUpdate(
      issueId,
      updateData,
      { new: true }
    ).populate('reportedBy assignedTo');

    if (!issue) {
      return res.status(404).json({ message: 'Sorun bulunamadı' });
    }

    res.json({ message: 'Sorun güncellendi', issue });
  } catch (error) {
    res.status(500).json({ message: 'Sunucu hatası', error: error.message });
  }
};
