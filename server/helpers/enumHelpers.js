// Helper functions to convert between string and Prisma enums

const getUserTypeEnum = (userType) => {
  if (typeof userType === 'string') {
    const mapping = {
      'student': 'STUDENT',
      'school': 'SCHOOL',
      'admin': 'ADMIN'
    };
    return mapping[userType.toLowerCase()] || 'STUDENT';
  }
  return userType;
};

const getLanguageLevelEnum = (level) => {
  if (typeof level === 'string') {
    const mapping = {
      'beginner': 'BEGINNER',
      'intermediate': 'INTERMEDIATE',
      'advanced': 'ADVANCED'
    };
    return mapping[level.toLowerCase()] || 'BEGINNER';
  }
  return level;
};

const getMatchTypeEnum = (type) => {
  if (typeof type === 'string') {
    return type.toUpperCase() === 'AUTOMATIC' ? 'AUTOMATIC' : 'MANUAL';
  }
  return type;
};

const getMatchStatusEnum = (status) => {
  if (typeof status === 'string') {
    const mapping = {
      'pending': 'PENDING',
      'active': 'ACTIVE',
      'completed': 'COMPLETED',
      'cancelled': 'CANCELLED'
    };
    return mapping[status.toLowerCase()] || 'PENDING';
  }
  return status;
};

const getActivityTypeEnum = (type) => {
  if (typeof type === 'string') {
    const mapping = {
      'tree_planting': 'TREE_PLANTING',
      'social': 'SOCIAL',
      'educational': 'EDUCATIONAL',
      'other': 'OTHER'
    };
    return mapping[type.toLowerCase()] || 'OTHER';
  }
  return type;
};

const getActivityStatusEnum = (status) => {
  if (typeof status === 'string') {
    const mapping = {
      'upcoming': 'UPCOMING',
      'ongoing': 'ONGOING',
      'completed': 'COMPLETED',
      'cancelled': 'CANCELLED'
    };
    return mapping[status.toLowerCase()] || 'UPCOMING';
  }
  return status;
};

const getProjectTypeEnum = (type) => {
  if (typeof type === 'string') {
    const mapping = {
      'blog': 'BLOG',
      'photo': 'PHOTO',
      'video': 'VIDEO',
      'mixed': 'MIXED'
    };
    return mapping[type.toLowerCase()] || 'BLOG';
  }
  return type;
};

const getProjectStatusEnum = (status) => {
  if (typeof status === 'string') {
    const mapping = {
      'draft': 'DRAFT',
      'pending': 'PENDING',
      'approved': 'APPROVED',
      'rejected': 'REJECTED'
    };
    return mapping[status.toLowerCase()] || 'PENDING';
  }
  return status;
};

// Convert Prisma enum to lowercase string for frontend
const enumToLower = (enumValue) => {
  if (!enumValue) return null;
  return typeof enumValue === 'string' ? enumValue.toLowerCase() : enumValue;
};

module.exports = {
  getUserTypeEnum,
  getLanguageLevelEnum,
  getMatchTypeEnum,
  getMatchStatusEnum,
  getActivityTypeEnum,
  getActivityStatusEnum,
  getProjectTypeEnum,
  getProjectStatusEnum,
  enumToLower
};
