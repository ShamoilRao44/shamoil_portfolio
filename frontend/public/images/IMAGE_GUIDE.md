# Image Placement Guide

## 📁 Where to Add Your Images

### 1. YOUR PERSONAL PHOTO
**Location:** `/app/frontend/public/images/profile/`
**File Name:** `shamoil.jpg` (or .png)
**Recommended Size:** 400x400px (square)
**Used in:** About section

---

### 2. INSTITUTION LOGOS

#### College Logo
**Location:** `/app/frontend/public/images/education/`
**File Name:** `aitr-logo.png` (or .jpg)
**Recommended Size:** 200x200px
**For:** Acropolis Institute of Technology and Research

#### School Logo
**Location:** `/app/frontend/public/images/education/`
**File Name:** `carmel-logo.png` (or .jpg)
**Recommended Size:** 200x200px
**For:** Carmel Convent Senior Secondary School

---

### 3. PROJECT SCREENSHOTS

#### Project 1: weQRed
**Location:** `/app/frontend/public/images/projects/`
**File Name:** `weqred.jpg` (or .png)
**Recommended Size:** 800x600px (or 16:9 ratio)

#### Project 2: Tethys
**Location:** `/app/frontend/public/images/projects/`
**File Name:** `tethys.jpg` (or .png)
**Recommended Size:** 800x600px (or 16:9 ratio)

#### Project 3: Natural Himalayas
**Location:** `/app/frontend/public/images/projects/`
**File Name:** `natural-himalayas.jpg` (or .png)
**Recommended Size:** 800x600px (or 16:9 ratio)

---

## ✏️ After Adding Images, Update mockData.js

Open: `/app/frontend/src/mockData.js`

### Update Personal Photo:
```javascript
imageUrl: "/images/profile/shamoil.jpg"
```

### Update Education Logos:
```javascript
logoUrl: "/images/education/aitr-logo.png"
logoUrl: "/images/education/carmel-logo.png"
```

### Update Project Images:
```javascript
imageUrl: "/images/projects/weqred.jpg"
imageUrl: "/images/projects/tethys.jpg"
imageUrl: "/images/projects/natural-himalayas.jpg"
```

---

## 📝 Quick Summary

```
/app/frontend/public/images/
├── profile/
│   └── shamoil.jpg              ← Your photo
├── education/
│   ├── aitr-logo.png            ← College logo
│   └── carmel-logo.png          ← School logo
└── projects/
    ├── weqred.jpg               ← Project 1 screenshot
    ├── tethys.jpg               ← Project 2 screenshot
    └── natural-himalayas.jpg    ← Project 3 screenshot
```
