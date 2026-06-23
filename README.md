# Todo App - Modern Task Management

A modern, feature-rich todo application built with Next.js 16, React 19, and Tailwind CSS. Includes local persistence, toast notifications, and a beautiful UI.

## ✨ Features

### 🎯 Core Features

- ✅ **Add, Edit, Delete Tasks** - Full CRUD operations
- ✅ **Mark Tasks as Complete** - Track progress with visual indicators
- ✅ **Real-time Progress Tracking** - See your completion percentage
- ✅ **Keyboard Shortcuts** - Press Enter to add/save, Escape to cancel edit

### 🔒 Data Persistence

- 📦 **LocalStorage Backup** - Tasks auto-save locally as JSON
- 💾 **Server Persistence** - Tasks persist on the server during runtime
- 🔄 **Fallback Support** - Auto-loads from localStorage if server fails
- ⚡ **Instant Sync** - Changes immediately reflected across the UI

### 🎨 Modern UI/UX

- 🎭 **Tailwind CSS** - Beautiful, responsive design system
- 🔔 **Toast Notifications** - Real-time feedback for all actions
- ⚙️ **Loading States** - Smooth loading indicators
- 📱 **Responsive Design** - Works on mobile, tablet, and desktop
- 🎯 **Accessibility** - Semantic HTML and ARIA attributes

### 🛠️ Developer Experience

- 📝 **Error Handling** - Comprehensive error messages
- 🔍 **TypeScript Ready** - Clean, maintainable code structure
- 📦 **Modern Stack** - Latest Next.js, React, and tooling
- 🚀 **Production Ready** - ESLint configured

## 📋 Tech Stack

| Technology   | Version | Purpose                 |
| ------------ | ------- | ----------------------- |
| Next.js      | 16.2.9  | React Framework         |
| React        | 19.2.4  | UI Library              |
| React DOM    | 19.2.4  | DOM Rendering           |
| Tailwind CSS | 3.4.1   | Styling & Design System |
| PostCSS      | 8.4.38  | CSS Processing          |
| Sonner       | 1.6.0   | Toast Notifications     |
| Lucide React | 0.455.0 | Icon Library            |
| ESLint       | 9       | Code Linting            |

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ (recommended Node 20+)
- npm or yarn

### Installation

1. **Install Dependencies**

```bash
npm install
```

2. **Run Development Server**

```bash
npm run dev
```

3. **Open Browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm run start
```

## 📖 Usage

### Adding a Task

1. Type your task in the input field
2. Press **Enter** or click **Add Task**
3. Get instant success notification

### Editing a Task

1. Click the **Edit Icon** (✏️) on any task
2. Modify the text
3. Click **Update** or press **Enter**
4. Click **Cancel** or press **Escape** to cancel

### Completing a Task

- Click the **Checkbox** on any task
- Task text will show with a strikethrough
- See your progress update in real-time

### Deleting a Task

- Click the **Delete Icon** (🗑️) on any task
- Task will fade out smoothly
- Get confirmation notification

## 🎨 Customization

### Styling

- Main styles: `src/app/globals.css`
- Tailwind config: `tailwind.config.js`
- CSS variables for theme customization

### Colors (in globals.css)

```css
--accent: #059669 /* Primary action color */ --danger: #dc2626
  /* Delete/danger color */ --edit-color: #d97706 /* Edit action color */
  --bg: #f3f4f6 /* Background color */ --card: #ffffff
  /* Card/component color */;
```

## 📊 API Routes

All API endpoints in `src/app/api/todos/route.jsx`

| Method | Endpoint     | Action          |
| ------ | ------------ | --------------- |
| GET    | `/api/todos` | Fetch all todos |
| POST   | `/api/todos` | Create new todo |
| PUT    | `/api/todos` | Update todo     |
| DELETE | `/api/todos` | Delete todo     |

## 🔧 Project Structure

```
todo-app/
├── src/
│   ├── app/
│   │   ├── api/todos/route.jsx    # API endpoints
│   │   ├── page.js                # Main app component
│   │   ├── layout.js              # Root layout + ToastProvider
│   │   └── globals.css            # Global styles & Tailwind
│   └── components/
│       └── ToastProvider.jsx       # Toast notification provider
├── public/                        # Static assets
├── tailwind.config.js             # Tailwind configuration
├── postcss.config.js              # PostCSS configuration
├── next.config.js                 # Next.js configuration
├── package.json                   # Dependencies
└── README.md                       # This file
```

## 🎯 Recent Upgrades

### Version 1.1.0 - Modern Stack Update

**Added:**

- ✨ Tailwind CSS for modern styling
- 🔔 Sonner toast notifications system
- 📱 Responsive design improvements
- 💾 localStorage persistence for data backup
- 🎯 Better error handling with user feedback
- 🔐 Input validation with helpful messages
- 🎨 Icon library integration (Lucide React)

**Improved:**

- 📊 Success/error messages for all operations
- ⚡ Better loading and empty states
- 🎭 Enhanced visual feedback
- 🔄 Automatic fallback to localStorage if server unavailable

## 🐛 Troubleshooting

### Tasks not persisting?

- Check browser's localStorage (DevTools > Application > LocalStorage)
- Clear cache and reload if needed
- Check console for error messages

### Notifications not showing?

- Ensure Sonner is properly installed
- Check that ToastProvider is in layout.js
- Look for CSS import in globals.css

### Styling issues?

- Run `npm run build` to rebuild Tailwind
- Clear `.next` folder and restart dev server
- Check tailwind.config.js paths are correct

## 📝 License

This project is open source and available for educational purposes.

## 🙏 Credits

Built with:

- [Next.js](https://nextjs.org)
- [React](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Sonner](https://sonner.emilkowal.ski)
- [Lucide React](https://lucide.dev)

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
