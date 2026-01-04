// Helper function to format numbers (upvotes, downvotes, views)
export const formatNumber = (num) => {
  const number = parseInt(num) || 0;
  if (number >= 1000000) {
    return (number / 1000000).toFixed(1) + "M";
  }
  if (number >= 1000) {
    return (number / 1000).toFixed(1) + "K";
  }
  return number.toString();
};

// Helper function to format time ago
export const formatTimeAgo = (dateString) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffInMs = now - date;
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

  if (diffInDays === 0) {
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
    if (diffInHours === 0) {
      const diffInMinutes = Math.floor(diffInMs / (1000 * 60));
      return diffInMinutes <= 1 ? "Just now" : `${diffInMinutes} minutes ago`;
    }
    return diffInHours === 1 ? "1 hour ago" : `${diffInHours} hours ago`;
  }
  if (diffInDays === 1) {
    return "1 day ago";
  }
  if (diffInDays < 7) {
    return `${diffInDays} days ago`;
  }
  if (diffInDays < 30) {
    const weeks = Math.floor(diffInDays / 7);
    return weeks === 1 ? "1 week ago" : `${weeks} weeks ago`;
  }
  if (diffInDays < 365) {
    const months = Math.floor(diffInDays / 30);
    return months === 1 ? "1 month ago" : `${months} months ago`;
  }
  const years = Math.floor(diffInDays / 365);
  return years === 1 ? "1 year ago" : `${years} years ago`;
};

// Helper function to render tags
export const renderTags = (tags) => {
  if (!tags || !Array.isArray(tags) || tags.length === 0) {
    return null;
  }
  return tags.map((tag, index) => (
    <span
      key={index}
      style={{
        borderRadius: '9999px',        
  border: '1px solid rgba(103, 232, 249, 0.2)',
  backgroundColor: 'rgba(103, 232, 249, 0.1)',  
  paddingLeft: '0.75rem',        
  paddingRight: '0.75rem',
  paddingTop: '0.25rem',         
  paddingBottom: '0.25rem',
      }}
    >
      #{tag.toLowerCase().replace(/\s+/g, "")}
    </span>
  ));
};
