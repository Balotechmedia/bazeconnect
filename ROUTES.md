# BazeConnect - Available Routes

## Public Routes (No Authentication Required)

### Main Pages
- `/` - Login/Register page (Home)
- `/not-found` - Custom 404 page
- `/error` - Error page for route-level errors
- `/global-error` - Global error handler

## Protected Routes (Authentication Required)

### Core Features
- `/feed` - Main social feed with posts
- `/profile/[userId]` - User profile page (e.g., `/profile/abc123`)
- `/notifications` - Notifications center
- `/friends` - Friend requests and friends list
- `/messages` - Direct messages
- `/search` - Search users and content

### Additional Features
- `/groups` - Browse groups
- `/groups/[groupId]` - Group details (e.g., `/groups/xyz789`)
- `/events` - Browse events
- `/events/[eventId]` - Event details (e.g., `/events/evt456`)
- `/marketplace` - Marketplace listings
- `/marketplace/[listingId]` - Marketplace item details (e.g., `/marketplace/mkt123`)
- `/admin` - Admin dashboard (requires admin role)

## API Routes

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/me` - Get current user info

### Posts
- `GET /api/posts` - Get all posts
- `POST /api/posts` - Create new post
- `POST /api/posts/[postId]/like` - Like/unlike post

### Profile
- `GET /api/profile/[userId]` - Get user profile
- `PUT /api/profile` - Update own profile
- `POST /api/profile/[userId]/follow` - Follow user
- `DELETE /api/profile/[userId]/follow` - Unfollow user
- `GET /api/profile/[userId]/followers` - Get followers
- `GET /api/profile/[userId]/following` - Get following
- `GET /api/profile/[userId]/posts` - Get user posts

### Friends
- `GET /api/friends/[userId]` - Check friendship status
- `DELETE /api/friends/[userId]` - Cancel request/unfriend
- `POST /api/friends/[userId]/request` - Send friend request
- `PUT /api/friends/[userId]/accept` - Accept friend request
- `PUT /api/friends/[userId]/decline` - Decline friend request
- `GET /api/friends/pending` - Get pending requests
- `GET /api/friends/list` - Get friends list

### Messages
- `GET /api/messages` - Get messages
- `GET /api/messages/conversations` - Get conversations
- `POST /api/messages/mark-read` - Mark messages as read

### Groups
- `GET /api/groups` - Get all groups
- `GET /api/groups/[groupId]` - Get group details
- `POST /api/groups/[groupId]/join` - Join group
- `DELETE /api/groups/[groupId]/leave` - Leave group

### Events
- `GET /api/events` - Get all events
- `GET /api/events/[eventId]` - Get event details
- `POST /api/events/[eventId]/rsvp` - RSVP to event
- `DELETE /api/events/[eventId]/rsvp` - Cancel RSVP

### Marketplace
- `GET /api/marketplace` - Get marketplace listings
- `GET /api/marketplace/[listingId]` - Get listing details
- `PATCH /api/marketplace/[listingId]/status` - Update listing status

### Notifications
- `GET /api/notifications` - Get notifications
- `PATCH /api/notifications/[notificationId]/read` - Mark as read
- `PATCH /api/notifications/mark-all-read` - Mark all as read

### Search
- `GET /api/search` - Search users and content

### Admin
- `GET /api/admin/stats` - Get admin statistics
- `GET /api/admin/users` - Get all users
- `DELETE /api/admin/users/[userId]` - Delete user
- `GET /api/admin/posts` - Get all posts
- `DELETE /api/admin/posts/[postId]` - Delete post
- `GET /api/admin/reports` - Get reports
- `PATCH /api/admin/reports/[reportId]` - Update report

## Common Navigation Paths

### From Feed
- Click user avatar → `/profile/[userId]`
- Click "Groups" → `/groups`
- Click "Events" → `/events`
- Click "Marketplace" → `/marketplace`
- Click "Friends" → `/friends`

### From Profile
- Click "Friends" count → Friends list dialog
- Click "Edit Profile" → Edit profile dialog
- Click "Message" → `/messages?user=[userId]`

### From Notifications
- Click notification → Linked page (profile, post, etc.)
- Click "Accept" on friend request → Accepts and updates status

### From Friends Page
- Tab: "Requests" → View pending friend requests
- Tab: "Sent" → View sent friend requests
- Tab: "All" → View all friends
- Click friend → `/profile/[friendId]`
- Click message icon → `/messages?user=[friendId]`

## Troubleshooting 404 Errors

1. **Check if route exists** - Refer to this document
2. **Check authentication** - Make sure you're logged in for protected routes
3. **Check dynamic routes** - Ensure IDs are correct (e.g., `/profile/abc123`)
4. **Clear browser cache** - Sometimes stale data causes issues
5. **Check console errors** - Open browser DevTools to see any errors

## Notes

- All dynamic routes (with `[param]`) require valid IDs
- Protected routes will redirect to login if not authenticated
- Admin routes require admin or club admin role
- Use the mobile bottom navigation for easy access to main features
