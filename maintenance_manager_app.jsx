# Lodge Maintenance Manager — Full Deployable Project

## Project Structure

```txt
lodge-maintenance-app/
├── package.json
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   └── MaintenanceDashboard.tsx
└── README.md
```

---

# package.json

```json
{
  "name": "lodge-maintenance-manager",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  },
  "dependencies": {
    "next": "14.2.5",
    "react": "18.2.0",
    "react-dom": "18.2.0",
    "lucide-react": "latest"
  },
  "devDependencies": {
    "autoprefixer": "latest",
    "postcss": "latest",
    "tailwindcss": "latest",
    "typescript": "latest"
  }
}
```

---

# next.config.js

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {}

module.exports = nextConfig
```

---

# tailwind.config.js

```javascript
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {}
  },
  plugins: []
}
```

---

# postcss.config.js

```javascript
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {}
  }
}
```

---

# app/layout.tsx

```tsx
import './globals.css'

export const metadata = {
  title: 'Lodge Maintenance Manager',
  description: 'Maintenance tracking for Leadwood, River and Moya Lodge'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
```

---

# app/globals.css

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  background: #f5f5f5;
  font-family: Arial, sans-serif;
}
```

---

# app/page.tsx

```tsx
import MaintenanceDashboard from '../components/MaintenanceDashboard'

export default function Home() {
  return <MaintenanceDashboard />
}
```

---

# components/MaintenanceDashboard.tsx

```tsx
'use client'

import { useState } from 'react'
import { AlertTriangle, CheckCircle } from 'lucide-react'

export default function MaintenanceDashboard() {
  const [tasks, setTasks] = useState<any[]>([])

  const [form, setForm] = useState({
    lodge: 'Leadwood',
    task: '',
    deadline: '',
    followup: '',
    priority: 'Medium',
    assigned: '',
    contractor: '',
    status: 'Pending'
  })

  const addTask = () => {
    if (!form.task) return

    setTasks([...tasks, form])

    setForm({
      lodge: 'Leadwood',
      task: '',
      deadline: '',
      followup: '',
      priority: 'Medium',
      assigned: '',
      contractor: '',
      status: 'Pending'
    })
  }

  const updateStatus = (index: number, status: string) => {
    const updated = [...tasks]
    updated[index].status = status
    setTasks(updated)
  }

  return (
    <div className="min-h-screen p-4 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Lodge Maintenance Manager
      </h1>

      <div className="bg-white p-4 rounded-2xl shadow mb-6 space-y-3">
        <input
          className="w-full border p-2 rounded-xl"
          placeholder="Lodge"
          value={form.lodge}
          onChange={(e) => setForm({ ...form, lodge: e.target.value })}
        />

        <input
          className="w-full border p-2 rounded-xl"
          placeholder="Maintenance Task"
          value={form.task}
          onChange={(e) => setForm({ ...form, task: e.target.value })}
        />

        <input
          type="date"
          className="w-full border p-2 rounded-xl"
          value={form.deadline}
          onChange={(e) => setForm({ ...form, deadline: e.target.value })}
        />

        <input
          className="w-full border p-2 rounded-xl"
          placeholder="Assigned Staff"
          value={form.assigned}
          onChange={(e) => setForm({ ...form, assigned: e.target.value })}
        />

        <input
          className="w-full border p-2 rounded-xl"
          placeholder="Contractor"
          value={form.contractor}
          onChange={(e) => setForm({ ...form, contractor: e.target.value })}
        />

        <textarea
          className="w-full border p-2 rounded-xl"
          placeholder="Follow-up Notes"
          value={form.followup}
          onChange={(e) => setForm({ ...form, followup: e.target.value })}
        />

        <select
          className="w-full border p-2 rounded-xl"
          value={form.priority}
          onChange={(e) => setForm({ ...form, priority: e.target.value })}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <button
          className="w-full bg-black text-white p-3 rounded-2xl"
          onClick={addTask}
        >
          Add Maintenance Task
        </button>
      </div>

      <div className="space-y-4">
        {tasks.map((task, i) => (
          <div key={i} className="bg-white p-4 rounded-2xl shadow">
            <div className="flex justify-between items-center">
              <h2 className="font-bold text-lg">{task.lodge}</h2>
              {task.priority === 'High' && (
                <AlertTriangle className="text-red-500" />
              )}
            </div>

            <p><strong>Task:</strong> {task.task}</p>
            <p><strong>Deadline:</strong> {task.deadline}</p>
            <p><strong>Assigned:</strong> {task.assigned}</p>
            <p><strong>Contractor:</strong> {task.contractor}</p>
            <p><strong>Follow-up:</strong> {task.followup}</p>
            <p><strong>Status:</strong> {task.status}</p>

            <div className="flex gap-2 mt-4">
              <button
                className="flex-1 bg-yellow-500 text-white p-2 rounded-xl"
                onClick={() => updateStatus(i, 'In Progress')}
              >
                Start
              </button>

              <button
                className="flex-1 bg-green-600 text-white p-2 rounded-xl"
                onClick={() => updateStatus(i, 'Completed')}
              >
                <div className="flex justify-center items-center gap-2">
                  <CheckCircle size={18} />
                  Complete
                </div>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
```

---

# README.md

```md
# Lodge Maintenance Manager

## Install

```bash
npm install
```

## Run

```bash
npm run dev
```

## Deploy to Vercel

1. Upload project to GitHub
2. Connect GitHub to Vercel
3. Click Deploy

Your app will then be live online.
```

---

# How To Deploy

## 1. Install Software

Install:

- Node.js
- Visual Studio Code
- GitHub Desktop

## 2. Create Project

Open terminal:

```bash
npx create-next-app@latest lodge-maintenance-app
```

Replace generated files with the files above.

## 3. Run Locally

```bash
npm install
npm run dev
```

## 4. Deploy Online

Push project to GitHub.

Then connect GitHub repository to Vercel.

Vercel automatically builds and hosts the app.

You will receive a live URL you can open directly on your Android phone.
