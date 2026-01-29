-- Sample data for GemCertify database
-- These can be used to test the website

-- Sample Certificates (5-digit numbers)
-- Use the admin dashboard to add these manually or use the API

-- Sample Vlogs
-- Use the admin dashboard to add these manually or use the API

-- Sample Popup
-- Use the admin dashboard to add these manually or use the API

-- Sample Welcome Screen
-- Use the admin dashboard to add these manually or use the API

-- Example API calls to add sample data:

# Add Sample Certificate:
# POST /api/certificates
# Headers: Authorization: Bearer <your-token>
# Body:
# {
#   "certificateNumber": "12345",
#   "imageUrl": "https://via.placeholder.com/800x600/8B5A2B/FFFFFF?text=Certificate+12345"
# }

# Add Sample Vlog:
# POST /api/vlogs
# Headers: Authorization: Bearer <your-token>
# Body:
# {
#   "title": "Understanding Diamond 4Cs",
#   "description": "Learn about Cut, Color, Clarity, and Carat in diamonds",
#   "thumbnail": "https://via.placeholder.com/400x225/8B5A2B/FFFFFF?text=4Cs",
#   "videoUrl": "https://www.youtube.com/embed/dQw4w9WgXcQ"
# }

# Add Sample Popup:
# POST /api/popup
# Headers: Authorization: Bearer <your-token>
# Body:
# {
#   "title": "Special Offer!",
#   "message": "Get 20% off on all certification services this month!",
#   "imageUrl": "",
#   "active": true
# }

# Add Sample Welcome Screen:
# POST /api/welcome-screen
# Headers: Authorization: Bearer <your-token>
# Body:
# {
#   "title": "Welcome to GemCertify",
#   "bannerImage": "https://via.placeholder.com/1920x1080/8B5A2B/FFFFFF?text=Welcome",
#   "activeStatus": true
# }
