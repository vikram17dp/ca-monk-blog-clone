# CA Monk Blog Application

A modern, responsive blog application built using Next.js, React, TanStack Query, Tailwind CSS, and shadcn/ui.  
This project demonstrates frontend architecture, server state management, and form validation using a mock backend.

---

## 🚀 Tech Stack

- **Framework:** Next.js (App Router)
- **Frontend:** React 19
- **State Management:** TanStack Query (v5)
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **Forms:** React Hook Form + Zod
- **Backend (Mock):** JSON Server
- **Language:** TypeScript

---

## ✨ Features

- Fetch all blogs using REST API
- View blog details by ID
- Create new blog posts
- Client-side form validation
- Optimistic UI updates with TanStack Query
- Responsive, modern UI
- Error and loading state handling

---

## 📁 Project Structure

src/
├── app/
│ ├── layout.tsx
│ ├── page.tsx
│ └── globals.css
├── components/
│ ├── Header.tsx
│ ├── BlogGrid.tsx
│ ├── BlogDetail.tsx
│ ├── CreateBlogDialog.tsx
│ └── ui/
├── lib/
│ └── utils.ts
db.json
package.json


---

## ⚙️ Setup Instructions

### 1️⃣ Install Dependencies
```bash
npm install


Start JSON Server (Backend)

npm run server

Backend runs at:

http://localhost:3001

Start Frontend

npm run dev

Frontend runs at:
http://localhost:3000

🔌 API Endpoints
Method	Endpoint	Description
GET	/blogs	Fetch all blogs
GET	/blogs/:id	Fetch blog by ID
POST	/blogs	Create new blog

Sample Blog Object
{
  "id": 1,
  "title": "Future of Fintech",
  "category": ["FINANCE", "TECH"],
  "description": "Exploring how AI and blockchain are reshaping financial services",
  "date": "2026-01-11T09:12:45.120Z",
  "coverImage": "https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg",
  "content": "Full blog content..."
}


Key Concepts Used

TanStack Query for server state & caching

React Hook Form for efficient form handling

Zod for schema-based validation

Component-based architecture

Client-side rendering using Next.js App Router

🧑‍💻 Author

Vikram D P
GitHub: https://github.com/vikram17dp


