# Claude Code Configuration

This file contains configuration and commands for Claude Code to help with development tasks.

## Common Commands

### Testing
```bash
# Add your test command here
npm test
```

### Linting
```bash
# Add your lint command here
npm run lint
```

### Type Checking
```bash
# Add your typecheck command here
npm run typecheck
```

### Build
```bash
# Add your build command here
npm run build
```

### Development Server
```bash
# Add your dev server command here
npm run dev
```

## Project Notes

- Todo app project
- Simple HTML/CSS/JavaScript todo application

## Project Structure

```
todo app/
├── Hooks/              # Reusable hooks
├── index.html          # Main HTML file with todo app structure
├── script.js           # JavaScript functionality for todo operations
├── style.css           # CSS styling for the application
├── Images/             # Image assets directory
│   ├── delete.png      # Delete button icon
│   ├── new.png         # Add new item icon
│   ├── note.png        # Header note icon
│   └── pencil.png      # Edit button icon
└── CLAUDE.md           # This configuration file
```

## Development Workflow

1. **File Structure**: This is a simple client-side todo application with no build process
2. **Main Files**:
   - `index.html`: Contains the HTML structure and references to CSS/JS
   - `script.js`: Contains all JavaScript functionality for CRUD operations
   - `style.css`: Contains all styling and responsive design
   - `Images/`: Contains UI icons for different actions

3. **Development Process**:
   - Open `index.html` directly in a browser for testing
   - Edit HTML structure in `index.html`
   - Modify styling in `style.css`
   - Update functionality in `script.js`
   - **When creating new page components, always add a link to that page in the header**
   - No compilation or build step required

4. **Testing**: Open `index.html` in browser and test functionality manually
- when making new page components, always add a link to that page in the header.
- to Updated CLAUDE.md to include the new theme-hook.js file in both the project structure and main files sections.