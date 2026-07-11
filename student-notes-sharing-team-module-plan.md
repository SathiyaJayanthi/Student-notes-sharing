# Student Notes Sharing Website — Team Module Plan

## How to use this document

Everyone should read the Shared Foundation section first and agree on it before splitting up. That section is the contract that lets each teammate build their module independently without blocking on someone else’s code. After that, each teammate picks one module and works against the contract, not against each other’s implementation.

---

## Shared Foundation (agree on this as a team, Day 1)

### Tech stack

- Frontend: HTML/CSS/JS, or React if the team is comfortable
- Backend/Database: Firebase Auth + Firestore + Storage
- Hosting: Firebase Hosting

### Firestore collections (shared data contract)

```text
users/{userId}
  name: string
  email: string
  department: string
  semester: number
  role: "student" | "admin"
  createdAt: timestamp

notes/{noteId}
  title: string
  description: string
  uploadedBy: userId
  department: string
  semester: number
  subject: string
  tags: [string]
  fileUrl: string
  status: "pending" | "approved" | "rejected"
  downloadCount: number
  avgRating: number
  createdAt: timestamp

notes/{noteId}/comments/{commentId}
  userId: string
  text: string
  createdAt: timestamp

notes/{noteId}/ratings/{userId}
  value: number (1-5)

bookmarks/{userId}/items/{noteId}
  createdAt: timestamp

reports/{reportId}
  noteId: string
  reportedBy: userId
  reason: string
  status: "open" | "resolved"
```

---

## Recommended team modules

### Module 1 — Authentication & User Profile

Owner: 1 person

Build:
- Sign up / login / logout using Firebase Auth with email-password
- Profile page with name, department, semester, and edit profile
- Role handling for student vs admin by checking a `role` field on login

Responsibilities:
- Create login and signup pages
- Handle Firebase authentication flow
- Save user profile data into Firestore under `users/{userId}`
- Expose a `currentUser` object that other modules can read from
- Protect private pages from unauthenticated users

Tasks:
- Build sign-in/sign-up UI
- Store user details after registration
- Create a profile page for viewing and editing profile information
- Load the logged-in user’s role and profile data on app startup
- Make sure logout clears the active session cleanly

Deliverables:
- Working login/signup/logout flow
- User profile data stored in Firestore
- Profile page that allows editing profile fields
- A shared `currentUser` state/object available to the rest of the app

Depends on:
- Nothing — this module can start immediately

---

### Module 2 — Note upload and file management

Responsibilities:
- Create the note upload form
- Upload files to Firebase Storage
- Save note metadata into Firestore
- Allow users to view their uploaded notes

Tasks:
- File picker for note uploads
- Upload file and generate a download URL
- Store note document with status as pending
- Display uploaded notes in a user dashboard

Deliverables:
- Upload form
- File storage integration
- Note records in Firestore

---

### Module 3 — Notes browsing, search, and filtering

Responsibilities:
- Display all approved notes to users
- Add search and filtering by subject, department, semester, and tags
- Show note cards with title, subject, uploader, and rating

Tasks:
- Build a home page or notes listing page
- Implement filters and search UI
- Query Firestore based on selected filters

Deliverables:
- Browse page
- Search and filter experience
- Approved notes visible to users

---

### Module 4 — Comments, ratings, and bookmarks

Responsibilities:
- Let users comment on notes
- Let users rate notes
- Allow users to bookmark favorite notes

Tasks:
- Create comment submission UI
- Store comments under the note document
- Store ratings in the ratings subcollection
- Save bookmarked notes to the bookmarks collection

Deliverables:
- Comment system
- Rating system
- Bookmark system

---

### Module 5 — Admin moderation and reports

Responsibilities:
- Allow admins to review submitted notes
- Approve or reject notes
- Review reports submitted by users

Tasks:
- Add admin dashboard
- Show notes with status pending
- Allow admin to change note status
- View and resolve reports

Deliverables:
- Admin review page
- Approval/rejection workflow
- Report handling flow

---

### Module 6 — UI/UX polish and responsive design

Responsibilities:
- Make the website look clean and usable
- Ensure pages work well on mobile and desktop
- Improve navigation and visual consistency

Tasks:
- Build shared layout and styling
- Add cards, forms, and buttons with consistent design
- Improve loading state and empty-state views

Deliverables:
- Responsive design
- Polished interface
- Better overall user experience

---

## Suggested team split

A practical split for a small team:

- Team Member 1: Authentication and user profile
- Team Member 2: Note upload and storage
- Team Member 3: Notes listing, search, and filters
- Team Member 4: Comments, ratings, and bookmarks
- Team Member 5: Admin moderation and reports

If the team is smaller, combine Modules 4 and 5 or assign UI polish as a shared final task.

---

## Integration checkpoints

Meet after each major milestone:

1. Authentication + profile setup
2. Upload flow + storage integration
3. Browse/search page connected to Firestore
4. Comments/ratings/bookmarks working
5. Admin moderation + reports working
6. Final UI polish and deployment

---

## Definition of done

A module is considered complete when:
- It works in the browser
- It uses the agreed Firestore structure
- It is connected to Firebase correctly
- It has basic error handling
- It can be demonstrated to the rest of the team
