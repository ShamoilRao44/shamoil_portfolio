# 📸 How to Add Your Images and Links

## 🖼️ STEP 1: Add Your Images

### File Structure
```
/app/frontend/public/images/
├── profile/
│   └── shamoil.jpg              ← Your personal photo
├── education/
│   ├── aitr-logo.png            ← College logo
│   └── carmel-logo.png          ← School logo
└── projects/
    ├── weqred.jpg               ← Project 1 screenshot
    ├── tethys.jpg               ← Project 2 screenshot
    └── natural-himalayas.jpg    ← Project 3 screenshot
```

### Image Specifications

| Image Type | Location | File Name | Recommended Size |
|------------|----------|-----------|------------------|
| **Your Photo** | `/app/frontend/public/images/profile/` | `shamoil.jpg` | 400x400px (square) |
| **College Logo** | `/app/frontend/public/images/education/` | `aitr-logo.png` | 200x200px |
| **School Logo** | `/app/frontend/public/images/education/` | `carmel-logo.png` | 200x200px |
| **Project 1 (weQRed)** | `/app/frontend/public/images/projects/` | `weqred.jpg` | 800x600px (16:9) |
| **Project 2 (Tethys)** | `/app/frontend/public/images/projects/` | `tethys.jpg` | 800x600px (16:9) |
| **Project 3 (Natural Himalayas)** | `/app/frontend/public/images/projects/` | `natural-himalayas.jpg` | 800x600px (16:9) |

---

## 🔗 STEP 2: Add Your Project Links

### Where to Edit?
Open file: **`/app/frontend/src/mockData.js`**

### Find the `projects` section and update the URLs:

```javascript
export const projects = [
  {
    id: 1,
    title: "weQRed - Restaurant Management",
    // ... other details ...
    githubUrl: "https://github.com/ShamoilRao44/weqred",  // ← CHANGE THIS
    demoUrl: "https://weqred-demo.com"                     // ← CHANGE THIS
  },
  {
    id: 2,
    title: "Tethys - Factory Management",
    // ... other details ...
    githubUrl: "https://github.com/ShamoilRao44/tethys",  // ← CHANGE THIS
    demoUrl: "https://tethys-demo.com"                     // ← CHANGE THIS
  },
  {
    id: 3,
    title: "Natural Himalayas Portfolio",
    // ... other details ...
    githubUrl: "https://github.com/ShamoilRao44/natural-himalayas",  // ← CHANGE THIS
    demoUrl: "https://naturalhimalayas.com"                           // ← CHANGE THIS
  }
];
```

### What if I don't have a live demo or GitHub link?
You can use these options:
- **No live demo yet?** Use your GitHub repo link for both
- **Private repo?** Link to your portfolio or LinkedIn
- **Keep it as is:** The buttons will show but won't navigate anywhere if you leave the placeholder

---

## 📄 STEP 3: Add Your Resume

**Location:** `/app/frontend/public/resume.pdf`

Just copy your resume PDF to this location:
```bash
cp /path/to/your/resume.pdf /app/frontend/public/resume.pdf
```

The "Download Resume" button will automatically work!

---

## ✅ Quick Checklist

- [ ] Add your personal photo: `/app/frontend/public/images/profile/shamoil.jpg`
- [ ] Add college logo: `/app/frontend/public/images/education/aitr-logo.png`
- [ ] Add school logo: `/app/frontend/public/images/education/carmel-logo.png`
- [ ] Add 3 project screenshots in `/app/frontend/public/images/projects/`
- [ ] Update GitHub URLs in `/app/frontend/src/mockData.js` (Line ~60-85)
- [ ] Update Live Demo URLs in `/app/frontend/src/mockData.js` (Line ~60-85)
- [ ] Add resume PDF: `/app/frontend/public/resume.pdf`

---

## 🎨 Example: How to Update a Project

**Before:**
```javascript
{
  id: 1,
  title: "weQRed - Restaurant Management",
  imageUrl: "/images/projects/weqred.jpg",
  demoUrl: "https://your-live-demo-link.com",  // ← CHANGE ME
  githubUrl: "https://github.com/yourusername/weqred"  // ← CHANGE ME
}
```

**After:**
```javascript
{
  id: 1,
  title: "weQRed - Restaurant Management",
  imageUrl: "/images/projects/weqred.jpg",
  demoUrl: "https://weqred.app",  // ✅ Your actual live demo
  githubUrl: "https://github.com/ShamoilRao44/weqred-app"  // ✅ Your actual repo
}
```

---

## 🔍 Where are the Buttons?

Each project card now has **2 buttons**:
1. **View Code** (left button) → Links to `githubUrl`
2. **Live Demo** (right button) → Links to `demoUrl`

The "In Development" tag has been **removed**.

---

## 💡 Pro Tips

1. **Image Formats**: Use `.jpg` for photos, `.png` for logos (transparency)
2. **Compress Images**: Keep file sizes under 500KB for fast loading
3. **Consistent Naming**: Stick to lowercase with hyphens (e.g., `my-project.jpg`)
4. **Test Links**: Make sure all URLs work before finalizing

---

## 🚀 After Making Changes

The website hot-reloads automatically! Just:
1. Add your images to the folders
2. Edit `/app/frontend/src/mockData.js`
3. Save the file
4. Refresh your browser at http://localhost:3000

**No restart needed!** ✨
