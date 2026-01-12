const Activity = require('../models/Activity');

// Create activity
exports.createActivity = async (req, res) => {
  try {
    const activity = new Activity(req.body);
    await activity.save();
    res.status(201).json({ message: 'Aktivite oluşturuldu', activity });
  } catch (error) {
    res.status(500).json({ message: 'Sunucu hatası', error: error.message });
  }
};

// Get all activities
exports.getActivities = async (req, res) => {
  try {
    const activities = await Activity.find().populate('createdBy participants');
    res.json(activities);
  } catch (error) {
    res.status(500).json({ message: 'Sunucu hatası', error: error.message });
  }
};

// Get activity by ID
exports.getActivityById = async (req, res) => {
  try {
    const activity = await Activity.findById(req.params.id).populate('createdBy');
    if (!activity) {
      return res.status(404).json({ message: 'Aktivite bulunamadı' });
    }
    res.json(activity);
  } catch (error) {
    res.status(500).json({ message: 'Sunucu hatası', error: error.message });
  }
};

// Update activity
exports.updateActivity = async (req, res) => {
  try {
    const activity = await Activity.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!activity) {
      return res.status(404).json({ message: 'Aktivite bulunamadı' });
    }

    res.json({ message: 'Aktivite güncellendi', activity });
  } catch (error) {
    res.status(500).json({ message: 'Sunucu hatası', error: error.message });
  }
};

// Delete activity
exports.deleteActivity = async (req, res) => {
  try {
    const activity = await Activity.findByIdAndDelete(req.params.id);
    if (!activity) {
      return res.status(404).json({ message: 'Aktivite bulunamadı' });
    }
    res.json({ message: 'Aktivite silindi' });
  } catch (error) {
    res.status(500).json({ message: 'Sunucu hatası', error: error.message });
  }
};

// Join activity
exports.joinActivity = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.userId;

    const activity = await Activity.findById(id);
    if (!activity) {
      return res.status(404).json({ message: 'Aktivite bulunamadı' });
    }

    if (activity.participants.includes(userId)) {
      return res.status(400).json({ message: 'Zaten bu etkinliğe katılıyorsunuz' });
    }

    activity.participants.push(userId);
    await activity.save();

    await activity.populate('createdBy participants');

    res.json({ message: 'Etkinliğe katıldınız', activity });
  } catch (error) {
    res.status(500).json({ message: 'Sunucu hatası', error: error.message });
  }
};
