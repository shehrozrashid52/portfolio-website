# Netlify Deployment Guide

## Your portfolio is ready for deployment! 🚀

### Files Prepared:
✅ index.html (main entry point)
✅ netlify.toml (configuration file)
✅ All links updated to reference index.html

### Deploy to Netlify:

#### Option 1: Drag & Drop (Easiest)
1. Go to https://app.netlify.com/drop
2. Drag your entire "Portfolio web" folder onto the page
3. Done! Your site will be live in seconds

#### Option 2: GitHub + Netlify (Recommended)
1. Create a new repository on GitHub
2. Push your portfolio files to the repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```
3. Go to https://app.netlify.com
4. Click "Add new site" → "Import an existing project"
5. Choose GitHub and select your repository
6. Deploy settings:
   - Build command: (leave empty)
   - Publish directory: (leave empty or put ".")
7. Click "Deploy site"

#### Option 3: Netlify CLI
1. Install Netlify CLI: `npm install -g netlify-cli`
2. Navigate to your portfolio folder
3. Run: `netlify deploy`
4. Follow the prompts
5. For production: `netlify deploy --prod`

### After Deployment:
- Your site will get a random URL like: `random-name-123.netlify.app`
- You can change this in Site settings → Domain management
- Add a custom domain if you have one

### Important Notes:
- All images in the "images" folder will be deployed
- The PDF resume will be downloadable
- All project links will work correctly
- The site is fully responsive and optimized

### Troubleshooting:
If images don't load:
- Make sure the "images" folder is in the same directory as index.html
- Check that image paths are correct (case-sensitive)

Need help? Check Netlify docs: https://docs.netlify.com
