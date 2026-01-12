const Message = require('../models/Message');
const Match = require('../models/Match');
const User = require('../models/User');

// Send message
exports.sendMessage = async (req, res) => {
  try {
    const { receiverId, matchId, subject, content } = req.body;
    const senderId = req.user.userId;

    // Verify match exists and user is part of it
    const match = await Match.findById(matchId);
    if (!match) {
      return res.status(404).json({ message: 'Eşleşme bulunamadı' });
    }

    if (match.student1.toString() !== senderId && match.student2.toString() !== senderId) {
      return res.status(403).json({ message: 'Bu eşleşmeye erişim yetkiniz yok' });
    }

    if (match.student1.toString() !== receiverId && match.student2.toString() !== receiverId) {
      return res.status(400).json({ message: 'Alıcı bu eşleşmenin parçası değil' });
    }

    const message = new Message({
      sender: senderId,
      receiver: receiverId,
      match: matchId,
      subject,
      content
    });

    await message.save();
    await message.populate('sender receiver match');

    res.status(201).json({ message: 'Mesaj gönderildi', data: message });
  } catch (error) {
    res.status(500).json({ message: 'Sunucu hatası', error: error.message });
  }
};

// Get messages for a match
exports.getMessages = async (req, res) => {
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

    const messages = await Message.find({ match: matchId })
      .populate('sender receiver')
      .sort({ createdAt: -1 });

    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: 'Sunucu hatası', error: error.message });
  }
};

// Get all conversations for user
exports.getConversations = async (req, res) => {
  try {
    const userId = req.user.userId;

    // Get all matches for user
    const matches = await Match.find({
      $or: [
        { student1: userId },
        { student2: userId }
      ],
      status: 'active'
    });

    const matchIds = matches.map(m => m._id);

    // Get last message for each match
    const conversations = await Message.aggregate([
      { $match: { match: { $in: matchIds } } },
      { $sort: { createdAt: -1 } },
      {
        $group: {
          _id: '$match',
          lastMessage: { $first: '$$ROOT' },
          unreadCount: {
            $sum: {
              $cond: [
                { $and: [{ $eq: ['$receiver', userId] }, { $eq: ['$isRead', false] }] },
                1,
                0
              ]
            }
          }
        }
      }
    ]);

    // Populate match and user info
    for (let conv of conversations) {
      const match = await Match.findById(conv._id).populate('student1 student2');
      conv.match = match;
      const lastMsg = await Message.findById(conv.lastMessage._id).populate('sender receiver');
      conv.lastMessage = lastMsg;
    }

    res.json(conversations);
  } catch (error) {
    res.status(500).json({ message: 'Sunucu hatası', error: error.message });
  }
};

// Mark message as read
exports.markAsRead = async (req, res) => {
  try {
    const { messageId } = req.params;
    const userId = req.user.userId;

    const message = await Message.findById(messageId);
    if (!message) {
      return res.status(404).json({ message: 'Mesaj bulunamadı' });
    }

    if (message.receiver.toString() !== userId) {
      return res.status(403).json({ message: 'Bu mesajı okuma yetkiniz yok' });
    }

    message.isRead = true;
    message.readAt = new Date();
    await message.save();

    res.json({ message: 'Mesaj okundu olarak işaretlendi', data: message });
  } catch (error) {
    res.status(500).json({ message: 'Sunucu hatası', error: error.message });
  }
};
