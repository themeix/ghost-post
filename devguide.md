# The Post Ghost Theme Development Guide

## Project Overview
- Ghost CMS theme based on Tripoli
- Uses Gulp for build system
- Supports Ghost v5.0.0+
- Features dark mode, search, and customizable components

## Directory Structure
```
/
├── assets/
│   ├── css/          # Compiled CSS files
│   ├── fonts/        # Custom web fonts
│   ├── js/           # JavaScript files
│   └── sass/         # SCSS source files
├── locales/          # Translation files
├── partials/         # Handlebars template partials
│   ├── comments/     # Comment system templates
│   ├── css/          # CSS injection templates
│   ├── icons/        # SVG icon templates
│   ├── integrations/ # Third-party integration templates
│   ├── search/       # Search functionality templates
│   └── structure/    # Core layout templates
└── *.hbs            # Main template files
```

## Build System
- Uses Gulp for task automation
- Key dependencies:
  - gulp-sass: SCSS compilation
  - gulp-autoprefixer: CSS vendor prefixing
  - gulp-rtlcss: RTL CSS generation
  - gulp-clean-css: CSS minification
  - gulp-concat: File concatenation
  - gulp-uglify: JavaScript minification

## SCSS Architecture
The SASS system follows ITCSS (Inverted Triangle CSS) methodology:

```
assets/sass/
├── tools/      # Mixins and functions
├── tokens/     # Design tokens, variables
├── generic/    # Reset and base styles
├── objects/    # OOCSS objects
├── elements/   # HTML element styling
├── components/ # UI components
└── trumps/     # Utilities and overrides
```

### Brand Colors
The theme uses CSS variables for consistent color application across components:

```css
/* Light mode brand colors */
--color-brand-yellow: #F7D351    # Primary brand color, used for backgrounds
--color-background-secondary: var(--color-brand-yellow)  # Applied via secondary background
```

Dark mode maintains its own color scheme, automatically switching when dark mode is enabled.

### Component Modules
Components are organized into discrete SCSS files:

1. Layout Components:
   - header
   - footer
   - nav
   - section
   - page-header

2. Content Components:
   - content
   - feature-image
   - table-of-contents
   - stack-stories
   - editors-picks

3. Card Components:
   - card (base)
   - card-archive
   - card-author
   - card-tag
   - Various editor cards (image, gallery, embed, etc.)

4. UI Elements:
   - button
   - tag
   - alerts
   - social-icons
   - share/share-popup
   - color-mode
   - visibility-label

5. Post Components:
   - byline
   - reading-time
   - timestamp
   - topper
   - newsletters-labels

## Theme Components
Key template partials:
- `default.hbs`: Base template
- `post.hbs`: Single post template
- `index.hbs`: Home page template
- `tag.hbs`: Tag archive template
- `author.hbs`: Author page template
- `page.hbs`: Static page template

## Configuration Options
Theme settings (configurable in Ghost admin):
```json
{
  "enable_search": true,
  "enable_post_access_label": true,
  "enable_post_card_excerpt": true,
  "enable_dark_mode": true,
  "dark_mode_accent_color": "#F0A45C",
  "date_format": "Month - Day - Year",
  "posts_per_page": 16,
  "image_sizes": {
    "profile-image": 384,
    "feature-image": 652,
    "feature-image-large": 1304
  }
}
```

Development Commands:
```bash
# Install dependencies
npm install

# Build theme
gulp build

# Watch for changes
gulp watch

# Create distribution zip
gulp zip
```
