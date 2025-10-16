# 🏔️ Lord of the Rings Portfolio Website

A stunning portfolio website inspired by the legendary world of Middle-earth and The Lord of the Rings. This React-based portfolio combines the epic aesthetic of Tolkien's universe with modern web development practices.

## ✨ Features

- **Hero Section**: Epic landing page with LOTR-themed title and call-to-action buttons
- **The Chronicle (About)**: Personal introduction with themed statistics
- **Powers & Abilities (Skills)**: Showcase your technical skills with mystical flair
- **Epic Quests (Projects)**: Display your projects as legendary quests
- **Send a Raven (Contact)**: Contact form with LOTR-themed design
- **Responsive Design**: Fully responsive across all devices
- **Smooth Animations**: Elegant fade-in and hover effects
- **Custom Styling**: Golden/brown color scheme reminiscent of Middle-earth

## 🎨 Design Elements

- **Fonts**: 
  - `Cinzel` for headings (medieval/fantasy style)
  - `Cormorant Garamond` for body text (elegant serif)
- **Color Palette**:
  - Primary Gold: `#d4af37`
  - Dark Background: `#1a1a1a`
  - Accent Browns: `#8b7355`, `#b8860b`
- **Visual Effects**:
  - Gradient backgrounds
  - Hover animations
  - Glowing effects
  - Custom scrollbar

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd <your-project-folder>
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

### Building for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## 📝 Customization

### Update Your Information

1. **Hero Section** (`src/components/Hero.js`):
   - Change "Your Name" to your actual name
   - Update the subtitle with your title/role

2. **About Section** (`src/components/About.js`):
   - Customize the biography text
   - Update the statistics

3. **Skills Section** (`src/components/Skills.js`):
   - Add/remove skills in the `skills` array
   - Update icons and descriptions

4. **Projects Section** (`src/components/Projects.js`):
   - Add your actual projects
   - Update titles, descriptions, tech stacks, and status

5. **Contact Section** (`src/components/Contact.js`):
   - Update email and location
   - Add your social media links
   - Implement actual form submission logic

### Color Scheme

To change the color scheme, update the following CSS variables throughout the component CSS files:
- `#d4af37` - Primary gold color
- `#1a1a1a` - Dark background
- `#8b7355` - Secondary brown

## 📁 Project Structure

```
src/
├── components/
│   ├── Hero.js & Hero.css
│   ├── About.js & About.css
│   ├── Skills.js & Skills.css
│   ├── Projects.js & Projects.css
│   ├── Contact.js & Contact.css
│   └── Footer.js & Footer.css
├── App.js
├── App.css
├── index.js
└── index.css
```

## 🛠️ Technologies Used

- **React** 18.2.0
- **React DOM** 18.2.0
- **React Scripts** 5.0.1
- **Google Fonts** (Cinzel, Cormorant Garamond)

## 📜 Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (one-way operation)

## 🎭 Theming Philosophy

This portfolio embraces the epic and mystical atmosphere of The Lord of the Rings:

- **Medieval Typography**: Elegant serif fonts that evoke ancient manuscripts
- **Earth Tones**: Gold and brown colors representing the natural world of Middle-earth
- **Epic Language**: Quest-themed terminology throughout the site
- **Magical Effects**: Subtle animations and glows that add mysticism

## 🌟 Future Enhancements

- [ ] Add actual backend for contact form
- [ ] Implement project detail modals
- [ ] Add dark/light theme toggle (Mordor/Rivendell modes)
- [ ] Include animated background particles
- [ ] Add sound effects (optional)
- [ ] Create a blog section "Tales from Middle-earth"

## 📄 License

This project is open source and available for personal use. Feel free to customize it for your own portfolio!

## 🙏 Acknowledgments

- Inspired by J.R.R. Tolkien's The Lord of the Rings
- Google Fonts for the beautiful typography
- The React community for excellent documentation

---

*"Even the smallest person can change the course of the future"* - Galadriel

Made with ⚔️ and 💍 in Middle-earth
