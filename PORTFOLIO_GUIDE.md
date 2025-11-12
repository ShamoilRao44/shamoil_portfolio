# Portfolio Website - Shamoil Rao

A modern, minimalist tech portfolio website built with React, featuring smooth animations, SVG graphics, and a fully responsive design.

## 🎨 Design Features

- **Minimalist Tech Design**: Clean, spacious layout with dark theme
- **Electric Cyan Accent**: Modern color scheme (#00d9ff) for a tech-focused feel
- **Subtle Animations**: Fade-in on scroll, hover effects, smooth transitions
- **SVG Graphics**: Custom decorative elements and icons using lucide-react
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **Fixed Navigation**: Smooth scrolling with backdrop blur effect on scroll

## 📁 Project Structure

```
/app/frontend/src/
├── components/
│   ├── Navigation.jsx      # Fixed navigation with mobile menu
│   ├── Hero.jsx           # Hero section with animated background
│   ├── About.jsx          # About section with personal info
│   ├── Skills.jsx         # Skills organized by category
│   ├── Experience.jsx     # Work experience timeline
│   ├── Projects.jsx       # Project showcase cards
│   ├── Education.jsx      # Education cards
│   ├── Achievements.jsx   # Achievements & activities
│   ├── Contact.jsx        # Contact information & CTA
│   └── Footer.jsx         # Footer with credits
├── mockData.js            # ⭐ ALL YOUR DATA IS HERE
├── App.js                 # Main app component
└── App.css                # Global styles & design system
```

## 📄 Adding Your Resume PDF

**Location**: `/app/frontend/public/resume.pdf`

Simply add your resume PDF file to the public folder:
```bash
# Copy your resume to the public folder
cp /path/to/your/resume.pdf /app/frontend/public/resume.pdf
```

The "Download Resume" button appears in:
- **Hero Section**: Middle button between "Get In Touch" and "View Projects"
- **About Section**: Below the highlight stats

## 🖼️ Adding Your Images

### 1. **Personal Photo** (About Section)
- **Location**: Public folder or src/assets/
- **File**: Add your photo as `/public/images/profile.jpg`
- **Update**: In `mockData.js`, change:
  ```javascript
  imageUrl: "/images/profile.jpg"  // or use a full URL
  ```

### 2. **Project Screenshots** (Projects Section)
- **Location**: `/public/images/projects/`
- **Files**: Add project images (e.g., `weqred.jpg`, `tethys.jpg`, `natural-himalayas.jpg`)
- **Update**: In `mockData.js` under `projects`:
  ```javascript
  export const projects = [
    {
      id: 1,
      title: "weQRed - Restaurant Management",
      imageUrl: "/images/projects/weqred.jpg",  // Update this
      // ... rest of the data
    },
    // ... other projects
  ];
  ```

### 3. **College & School Logos** (Education Section)
- **Location**: `/public/images/education/`
- **Files**: Add institution logos (e.g., `aitr-logo.png`, `carmel-logo.png`)
- **Update**: In `mockData.js` under `education`:
  ```javascript
  export const education = [
    {
      id: 1,
      degree: "B.Tech in Computer Science...",
      logoUrl: "/images/education/aitr-logo.png",  // Update this
      // ... rest of the data
    },
    // ... other education
  ];
  ```

## ✏️ Customizing Content

All content is centralized in `/app/frontend/src/mockData.js`. Simply edit this file to update:

### Personal Information
```javascript
export const personalInfo = {
  name: "Your Name",
  title: "Your Title",
  tagline: "Your tagline",
  email: "your.email@example.com",
  phone: "+1 234 567 8900",
  location: "Your City, Country",
  bio: "Your bio text here...",
  social: {
    linkedin: "https://linkedin.com/in/yourprofile",
    github: "https://github.com/yourusername",
    email: "mailto:your.email@example.com"
  }
};
```

### Skills
Add or remove skills:
```javascript
export const skills = [
  { name: "React", category: "Framework", icon: "Code2" },
  { name: "Node.js", category: "Backend", icon: "Server" },
  // Add more skills...
];
```

**Available Icons**: All icons from [lucide-react](https://lucide.dev/icons/) - just use the icon name

### Projects
```javascript
export const projects = [
  {
    id: 1,
    title: "Project Name",
    description: "Project description",
    tech: ["Tech1", "Tech2", "Tech3"],
    features: [
      "Feature 1 description",
      "Feature 2 description"
    ],
    imageUrl: "/path/to/image.jpg",
    demoUrl: "https://demo-url.com",  // Optional
    githubUrl: "https://github.com/repo"  // Optional
  },
  // Add more projects...
];
```

### Work Experience
```javascript
export const experience = [
  {
    id: 1,
    company: "Company Name",
    role: "Your Role",
    location: "Location",
    duration: "Month Year - Month Year",
    description: [
      "Responsibility 1",
      "Responsibility 2",
      "Achievement 1"
    ],
    current: true  // Set to true for current position
  },
  // Add more experiences...
];
```

### Education
```javascript
export const education = [
  {
    id: 1,
    degree: "Degree Name",
    institution: "Institution Name",
    location: "City",
    duration: "Month Year - Month Year",
    cgpa: "X.XX",
    logoUrl: "/path/to/logo.png"
  },
  // Add more education entries...
];
```

### Achievements
```javascript
export const achievements = [
  {
    id: 1,
    title: "Achievement Title",
    description: "Description of the achievement",
    year: "2024"
  },
  // Add more achievements...
];
```

## 🎨 Customizing Colors

Edit `/app/frontend/src/App.css` to change the color scheme:

```css
:root {
  --bg-primary: #0f1419;        /* Main background */
  --bg-secondary: #1a1f2e;      /* Alternate background */
  --bg-card: #1e2836;           /* Card backgrounds */
  --text-primary: #e6e8eb;      /* Primary text color */
  --text-secondary: #9ca3af;    /* Secondary text color */
  --accent-primary: #00d9ff;    /* Main accent color (cyan) */
  --accent-secondary: #14b8a6;  /* Secondary accent (teal) */
  --border-color: #2d3748;      /* Border colors */
}
```

## 🚀 Running the Project

```bash
# The project is already running!
# Frontend: http://localhost:3000

# If you need to restart:
sudo supervisorctl restart frontend
```

## 📱 Responsive Design

The website is fully responsive with breakpoints at:
- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px

Mobile features include:
- Hamburger menu navigation
- Stacked layouts
- Full-width buttons
- Touch-friendly interactions

## 🎭 Animations

All animations are subtle and professional:
- **Fade-in on scroll**: Elements animate into view as you scroll
- **Hover effects**: Cards lift and glow on hover
- **Smooth scrolling**: Navigation links scroll smoothly to sections
- **Button effects**: Scale and glow on hover
- **Navigation transition**: Backdrop blur appears on scroll

## 📝 Next Steps

1. **Add Your Images**: Follow the instructions above to add all your images
2. **Update Content**: Edit `mockData.js` with your actual information
3. **Customize Colors**: (Optional) Change the color scheme in `App.css`
4. **Test Everything**: Check all sections and links work correctly
5. **Deploy**: Your portfolio is ready to deploy!

## 🔗 Important Links

- **LinkedIn**: Update in mockData.js
- **GitHub**: Update in mockData.js  
- **Email**: Update in mockData.js

## 💡 Tips

- **Image Sizes**:
  - Profile photo: 400x400px recommended
  - Project screenshots: 800x600px or 16:9 ratio
  - Institution logos: 200x200px recommended

- **Optimizing Images**:
  - Use WebP format for better performance
  - Compress images before adding
  - Keep file sizes under 500KB

- **SEO**:
  - Update page title in `/public/index.html`
  - Add meta description
  - Add favicon

---

**Built with React & FastAPI** | Designed by E1 (Emergent AI)
