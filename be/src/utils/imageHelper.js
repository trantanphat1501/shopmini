/**
 * Format image path to full URL
 * @param {string} imagePath - Relative image path (e.g., "/uploads/images/product/...")
 * @param {string} baseUrl - Base URL from environment (e.g., "http://localhost:8888")
 * @returns {string} Full URL or original path if invalid
 */
const formatImageUrl = (imagePath, baseUrl = null) => {
  if (!imagePath) return null;
  
  // If already a full URL, return as is
  if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
    return imagePath;
  }

  // Get base URL from environment or use default
  const apiUrl = baseUrl || process.env.API_URL || 'http://localhost:8888';
  
  // Remove trailing slash from API_URL if exists
  const cleanApiUrl = apiUrl.replace(/\/$/, '');
  
  // Ensure imagePath starts with /
  const cleanImagePath = imagePath.startsWith('/') ? imagePath : `/${imagePath}`;
  
  return `${cleanApiUrl}${cleanImagePath}`;
};

/**
 * Format array of image paths to full URLs
 * @param {string[]|null} images - Array of image paths
 * @param {string} baseUrl - Base URL from environment
 * @returns {string[]|null} Array of full URLs
 */
const formatImageUrls = (images, baseUrl = null) => {
  if (!images || !Array.isArray(images)) return images;
  
  return images.map(image => {
    if (typeof image === 'string') {
      return formatImageUrl(image, baseUrl);
    }
    return image;
  });
};

/**
 * Format product images and thumbnail
 * @param {Object} product - Product object
 * @param {string} baseUrl - Base URL from environment
 * @returns {Object} Product with formatted image URLs
 */
const formatProductImages = (product, baseUrl = null) => {
  if (!product) return product;
  
  const productJson = product.toJSON ? product.toJSON() : product;
  
  // Format images array
  if (productJson.images) {
    productJson.images = formatImageUrls(productJson.images, baseUrl);
  }
  
  // Format thumbnail
  if (productJson.thumbnail) {
    productJson.thumbnail = formatImageUrl(productJson.thumbnail, baseUrl);
  }
  
  // Format variant images if exists
  if (productJson.variants && Array.isArray(productJson.variants)) {
    productJson.variants = productJson.variants.map(variant => {
      if (variant.images && Array.isArray(variant.images)) {
        variant.images = formatImageUrls(variant.images, baseUrl);
      }
      return variant;
    });
  }
  
  return productJson;
};

/**
 * Format user avatar URL
 * @param {Object} user - User object
 * @param {string} baseUrl - Base URL from environment
 * @returns {Object} User with formatted avatar URL
 */
const formatUserAvatar = (user, baseUrl = null) => {
  if (!user) return user;
  
  const userJson = user.toJSON ? user.toJSON() : user;
  
  // Format avatar
  if (userJson.avatar) {
    userJson.avatar = formatImageUrl(userJson.avatar, baseUrl);
  }
  
  return userJson;
};

/**
 * Format array of users with avatar URLs
 * @param {Array} users - Array of user objects
 * @param {string} baseUrl - Base URL from environment
 * @returns {Array} Array of users with formatted avatar URLs
 */
const formatUserAvatars = (users, baseUrl = null) => {
  if (!users || !Array.isArray(users)) return users;
  
  return users.map(user => formatUserAvatar(user, baseUrl));
};

/**
 * Format review with user avatar
 * @param {Object} review - Review object
 * @param {string} baseUrl - Base URL from environment
 * @returns {Object} Review with formatted user avatar
 */
const formatReviewImages = (review, baseUrl = null) => {
  if (!review) return review;
  
  const reviewJson = review.toJSON ? review.toJSON() : review;
  
  // Format review images
  if (reviewJson.images && Array.isArray(reviewJson.images)) {
    reviewJson.images = formatImageUrls(reviewJson.images, baseUrl);
  }
  
  // Format user avatar if exists
  if (reviewJson.user && reviewJson.user.avatar) {
    reviewJson.user.avatar = formatImageUrl(reviewJson.user.avatar, baseUrl);
  }
  
  return reviewJson;
};

/**
 * Format array of reviews with images and user avatars
 * @param {Array} reviews - Array of review objects
 * @param {string} baseUrl - Base URL from environment
 * @returns {Array} Array of reviews with formatted images and avatars
 */
const formatReviewImagesList = (reviews, baseUrl = null) => {
  if (!reviews || !Array.isArray(reviews)) return reviews;
  
  return reviews.map(review => formatReviewImages(review, baseUrl));
};

module.exports = {
  formatImageUrl,
  formatImageUrls,
  formatProductImages,
  formatUserAvatar,
  formatUserAvatars,
  formatReviewImages,
  formatReviewImagesList,
};

