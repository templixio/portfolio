# 🔧 Troubleshooting Guide - Projects Not Showing

## Quick Fixes

### 1. Clear Browser Cache & Hard Reload
```
Windows: Ctrl + Shift + R
Mac: Cmd + Shift + R
```

### 2. Restart Development Server
```bash
# Stop the server (Ctrl + C)
# Then restart
npm run dev
```

### 3. Clear Vite Cache
```bash
# Delete cache folders
rmdir /s /q node_modules\.vite
rmdir /s /q dist

# Restart dev server
npm run dev
```

### 4. Check Browser Console
Open DevTools (F12) and check for:
- Console errors (red messages)
- Network errors (failed image loads)
- Look for "Projects component mounted" log
- Look for "Number of projects: 5" log

## Common Issues & Solutions

### Issue: Cards Not Visible

**Solution 1: Scroll Down**
The projects section is below the Hero and About sections. Scroll down to see it.

**Solution 2: Check if GSAP is Blocking**
The cards might be animating in. Wait 1-2 seconds after scrolling to the section.

**Solution 3: Disable Animations Temporarily**
Edit `src/components/Projects.tsx` and comment out the GSAP useEffect:

```tsx
// useEffect(() => {
//   const ctx = gsap.context(() => {
//     ...
//   }, sectionRef);
//   return () => ctx.revert();
// }, []);
```

### Issue: Images Not Loading

**Check if images exist:**
```bash
dir src\assets\project-*.jpg
```

Should show 6 files (project-1.jpg through project-6.jpg)

**Solution:** If images are missing, they need to be added to `src/assets/`

### Issue: Black/Empty Cards

**Cause:** Background might be too transparent

**Solution:** The component now has inline styles with more opaque backgrounds:
```tsx
background: 'linear-gradient(135deg, hsl(230 25% 10% / 0.8), hsl(230 25% 7% / 0.6))'
```

### Issue: Section Exists But Empty

**Check Console Logs:**
1. Open DevTools (F12)
2. Go to Console tab
3. Look for:
   - "Projects component mounted" ✓
   - "Number of projects: 5" ✓

If you see these logs, the component is rendering.

**Check Elements:**
1. Open DevTools (F12)
2. Go to Elements/Inspector tab
3. Find `<section id="projects">`
4. Look for `.projects-grid` div
5. Should contain 5 `.project-card` divs

## Debugging Steps

### Step 1: Verify Component is Rendering

Add this temporary code to `src/components/Projects.tsx` before the return statement:

```tsx
console.log('Rendering projects:', projects.length);
console.log('First project:', projects[0]);
```

### Step 2: Check CSS Classes

In DevTools Elements tab, select a `.project-card` and check:
- Computed styles show `opacity: 1`
- `visibility: visible`
- `display: block` (not `none`)
- Background color is visible

### Step 3: Simplify Component

Create a minimal test version in `src/components/Projects.tsx`:

```tsx
const Projects = () => {
  return (
    <section id="projects" style={{ padding: '100px 20px', background: '#1a1a2e' }}>
      <h2 style={{ color: 'white', textAlign: 'center', marginBottom: '40px' }}>
        Featured Projects
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', maxWidth: '1200px', margin: '0 auto' }}>
        {[1, 2, 3, 4, 5].map((num) => (
          <div key={num} style={{ 
            background: '#2a2a4e', 
            padding: '20px', 
            borderRadius: '10px',
            color: 'white',
            minHeight: '300px'
          }}>
            <h3>Project {num}</h3>
            <p>This is project {num}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
```

If this works, the issue is with styling. If it doesn't, there's a routing/component issue.

## Check List

- [ ] Dev server is running (`npm run dev`)
- [ ] Browser is open to `http://localhost:5173`
- [ ] No console errors in DevTools
- [ ] Scrolled down past Hero and About sections
- [ ] Hard refreshed browser (Ctrl+Shift+R)
- [ ] Images exist in `src/assets/`
- [ ] Component logs appear in console

## Still Not Working?

### Nuclear Option: Fresh Install

```bash
# Backup your changes
git add .
git commit -m "backup"

# Clean install
rmdir /s /q node_modules
del package-lock.json
npm install

# Restart
npm run dev
```

### Check Specific Files

1. **src/pages/Index.tsx** - Should import and render `<Projects />`
2. **src/components/Projects.tsx** - Should have the projects array with 5 items
3. **src/assets/** - Should have project-1.jpg through project-5.jpg

### Browser-Specific Issues

**Try a different browser:**
- Chrome
- Firefox
- Edge

Some browsers cache aggressively.

## Expected Behavior

When working correctly, you should see:

1. **Hero Section** - 3D background with "Hi, I'm devNexus"
2. **About Section** - Profile image and skills
3. **Projects Section** - Title "Featured Projects" with 5 cards in a grid
4. **Contact Section** - Contact form
5. **Footer** - Links and copyright

The projects section should be visible after scrolling down ~2-3 screen heights.

## Get More Help

If none of these solutions work:

1. Check the browser console for specific error messages
2. Take a screenshot of the DevTools console
3. Check if other sections (Hero, About) are rendering correctly
4. Verify the build works: `npm run build`

## Quick Test Command

Run this to verify everything compiles:

```bash
npm run build
```

If the build succeeds, the code is valid. The issue is likely:
- Browser cache
- Dev server not restarted
- Scrolling position
- Animation timing
