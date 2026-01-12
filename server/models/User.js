const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  userType: {
    type: String,
    enum: ['student', 'school', 'admin'],
    required: true
  },
  isApproved: {
    type: Boolean,
    default: false
  },
  // Additional fields for students
  age: {
    type: Number,
    required: function() {
      return this.userType === 'student';
    }
  },
  country: {
    type: String,
    required: function() {
      return this.userType === 'student';
    }
  },
  interests: [{
    type: String
  }],
  learningLanguage: {
    type: String,
    required: function() {
      return this.userType === 'student';
    }
  },
  languageLevel: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced'],
    required: function() {
      return this.userType === 'student';
    }
  },
  nativeLanguage: {
    type: String,
    required: function() {
      return this.userType === 'student';
    }
  },
  grade: {
    type: String,
    required: function() {
      return this.userType === 'student';
    }
  },
  school: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: function() {
      return this.userType === 'student';
    }
  },
  bio: {
    type: String
  },
  profileImage: {
    type: String
  },
  // Additional fields for schools
  address: {
    type: String,
    required: function() {
      return this.userType === 'school';
    }
  },
  phone: {
    type: String
  },
  website: {
    type: String
  },
  description: {
    type: String
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('User', userSchema);
