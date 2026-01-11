# Portfolio Website

A modern, creative portfolio website featuring an interactive Three.js ambient 3D background, showcasing professional experience, skills, and projects with a visually appealing design.

## Features

- **Interactive 3D Background**: Ambient Three.js scene with particle systems, geometric shapes, and dynamic lighting
- **Mouse & Scroll Interaction**: 3D elements respond to mouse movement and scroll position
- **Modern Typography**: Google Fonts (Inter & Space Grotesk) with refined spacing and hierarchy
- **Smooth Animations**: Scroll-triggered animations and fluid transitions throughout
- **Fully Responsive**: Optimized for mobile, tablet, and desktop devices
- **Professional Design**: Clean UI with gradient accents and credit card-style contact section
- **Performance Optimized**: Efficient rendering with adaptive quality and smooth 30-60fps animations

## Technologies Used

- **Three.js** (ES Modules) - 3D graphics, particle systems, and ambient effects
- **Google Fonts** - Inter (body text) and Space Grotesk (headings)
- **Vanilla JavaScript** - No framework dependencies
- **CSS3** - Modern styling with animations and gradients
- **HTML5** - Semantic markup

## Project Structure

```
Portfolio/
├── index.html          # Main HTML file
├── css/
│   └── style.css      # Main stylesheet with typography and animations
├── js/
│   ├── main.js        # Three.js ambient background scene and animations
│   ├── sections.js    # Section management, navigation, and scroll handling
│   ├── skills.js       # Skills section interactive effects
│   └── utils.js        # Utility functions (throttle, debounce, etc.)
├── server.py          # Local development server
├── README.md          # Project documentation
└── .gitignore         # Git ignore file
```

## Getting Started

### Local Development

**Important:** Due to browser security restrictions, you **must** use a local server. Opening `index.html` directly (file://) will prevent external scripts (like Three.js CDN) from loading.

1. Clone the repository:
```bash
git clone <your-repo-url>
cd Portfolio
```

2. Start a local server using one of these methods:

**Option 1: Using the included Python server (Recommended)**
```bash
python3 server.py
```
This will automatically open your browser at `http://localhost:8000`

**Option 2: Using Python's built-in server**
```bash
python3 -m http.server 8000
```
Then navigate to `http://localhost:8000` in your browser

**Option 3: Using Node.js (with http-server)**
```bash
npx http-server -p 8000
```

**Option 4: Using PHP**
```bash
php -S localhost:8000
```

3. The portfolio will be available at `http://localhost:8000`

## Deployment to GitHub Pages

### Method 1: Using GitHub Web Interface

1. Push your code to a GitHub repository
2. Go to your repository settings
3. Navigate to "Pages" in the left sidebar
4. Under "Source", select the branch (usually `main` or `master`)
5. Select the folder (usually `/root`)
6. Click "Save"
7. Your site will be available at `https://<username>.github.io/<repository-name>`

### Method 2: Using GitHub CLI

```bash
# Install GitHub CLI if not already installed
# Then authenticate and push
gh repo create <repo-name> --public
git remote add origin https://github.com/<username>/<repo-name>.git
git push -u origin main

# Enable GitHub Pages
gh api repos/<username>/<repo-name>/pages -X POST -f source[branch]=main -f source[path]=/
```

### Method 3: Using gh-pages Branch

```bash
# Create and checkout gh-pages branch
git checkout -b gh-pages

# Remove unnecessary files (if any)
# Push to gh-pages branch
git push origin gh-pages
```

## Customization

### Updating Content

- Edit `index.html` to update personal information, experience, projects, etc.
- Modify section content directly in the HTML file
- Update contact information in the credit card section

### Styling

- Edit `css/style.css` to change colors, fonts, spacing, etc.
- Color scheme is defined in CSS variables at the top of `style.css`:
  - `--primary-color`: #6366f1
  - `--secondary-color`: #8b5cf6
  - `--accent-color`: #ec4899
- Typography uses Google Fonts (Inter & Space Grotesk)

### 3D Background

- Modify `js/main.js` to adjust:
  - Particle count and colors
  - Geometric shapes (types, sizes, positions)
  - Lighting configuration
  - Camera settings and movement
  - Mouse and scroll interaction sensitivity
- The scene uses ES module imports for Three.js from CDN

### Performance Tuning

- Adjust particle count in `createParticleSystem()` function
- Modify frame rate target in `targetFPS` variable
- Enable/disable antialiasing based on device capabilities
- Adjust update frequencies for animations

## Browser Support

- Chrome (latest) - Full support
- Firefox (latest) - Full support
- Safari (latest) - Full support
- Edge (latest) - Full support

**Note:** Three.js ES modules require modern browsers with ES6 module support.

## Performance Tips

- The Three.js scene is optimized for performance:
  - Adaptive particle count (150-250 based on device)
  - Frame rate throttling (target 30 FPS)
  - Intersection Observer for visibility-based pausing
  - Throttled scroll and mouse events
- Animations use `requestAnimationFrame` for smooth rendering
- Scroll events are throttled to prevent performance issues
- Canvas pauses when not visible to save resources

## Key Sections

- **Hero**: Animated greeting, name reveal, and professional subtitle
- **About Me**: Professional summary with visual statistics
- **Skills & Technologies**: Interactive 3D cards with animated skill lists
- **Experience**: Timeline with company details and website links
- **Projects**: Project showcase with detailed descriptions
- **Contact**: Credit card-style contact section with flip animation

## License

© 2025 Copyright: Vivek Sharma

## Contact

- **Email**: sharmavikku14@gmail.com
- **GitHub**: [vikku14](https://github.com/vikku14)
- **LinkedIn**: [vivek-the-boss](https://www.linkedin.com/in/vivek-the-boss/)
- **Previous Portfolio**: [portfolio23](https://vikku14.github.io/portfolio23/)
