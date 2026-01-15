# Quick Start Guide - Wix Portfolio Layout

Follow these steps to implement the portfolio layout on your Wix website.

## Step 1: Enable Wix Velo (Developer Mode)

1. Open your Wix site in the Editor
2. Click on **Dev Mode** toggle in the top bar (or go to Settings > Developer Tools)
3. Click **Turn On Dev Mode**

## Step 2: Create the Portfolio Page

1. Click **Add Page** (+) in the Pages menu
2. Name it "Portfolio" or your preferred name
3. Select a **Blank Page** template

## Step 3: Add Page Elements

### A. Filter Buttons (Top Navigation)
1. Click **Add** (+) on the left sidebar
2. Go to **Button** and add 6 buttons horizontally
3. Label them:
   - "Semua Proyek" → ID: `btnAll`
   - "PU Foam Spray" → ID: `btnPUFoamSpray`
   - "PU Foam Inject" → ID: `btnPUFoamInject`
   - "Waterproofing" → ID: `btnWaterproofing`
   - "Intumescent Paint" → ID: `btnIntumescentPaint`
   - "Thermal Insulation" → ID: `btnThermalInsulation`

**To set button IDs:**
- Click on button
- Click the **Settings** icon (⚙️)
- Expand **Advanced Settings**
- Set the **ID (Velo)** field

### B. Projects Grid (Repeater)
1. Click **Add** (+) → **Lists & Grids** → **Repeater**
2. Set ID to: `projectsRepeater`
3. Inside the repeater, add:
   - **Image** (ID: `projectImage`)
   - **Text** for title (ID: `projectTitle`)
   - **Text** for badge (ID: `projectBadge`) - position at top-left of image
   - **Text** for category (ID: `projectCategory`)
   - **Text** for area (ID: `projectArea`)

4. Arrange them vertically in a card layout
5. Set repeater to **Grid Layout** (3 columns)

### C. Load More Button
1. Add a **Button** at the bottom
2. Set text to "Load More Projects"
3. Set ID to: `btnLoadMore`
4. Center align it

## Step 4: Add the Code

1. With Dev Mode enabled, you'll see a **Code Panel** at the bottom
2. Click on your page name (e.g., "Portfolio (Page Code)")
3. **Delete all existing code**
4. **Copy and paste** the entire code from `pages/Portfolio.js`
5. Click **Save**

## Step 5: Customize Your Data

In the `Portfolio.js` file, find the `projectsData` array and update it with your actual projects:

```javascript
const projectsData = [
    {
        _id: '1',
        title: 'Your Project Name',
        category: 'Thermal Insulation',
        categorySlug: 'thermal-insulation',
        area: '5,000 m²',
        image: 'https://static.wixstatic.com/media/your-image.jpg',
        featured: true,
        order: 1
    },
    // Add more projects...
];
```

### How to get Wix image URLs:
1. Upload images to your Media Manager
2. Right-click on an image → **Copy Image Address**
3. Paste the URL in the `image` field

## Step 6: Style Your Page

Follow the styling guide in `styles/portfolio-styling-guide.md` to:
- Style the filter buttons (active/inactive states)
- Design the project cards
- Add hover effects
- Make it responsive

### Quick Styling Tips:
1. **Select all filter buttons** → Right panel → Design
2. Set border-radius to 25px for pill shape
3. Set padding to create spacing
4. For the active button, change background color to dark red

## Step 7: Test Your Page

1. Click **Preview** to test the page
2. Try clicking different filter buttons
3. Test the "Load More" button
4. Check on mobile view (click mobile icon in top bar)

## Step 8: Publish

1. Click **Publish** in the top right
2. Your portfolio page is now live!

## Optional: Use Wix Database (Advanced)

If you want to manage projects via Wix CMS:

1. Go to **CMS** in the left sidebar
2. Click **Add Collection**
3. Name it "Projects"
4. Add fields as described in `database/projects-schema.json`
5. In your code, uncomment the database function at the bottom
6. Replace the page load function call

## Troubleshooting

### Buttons don't work
- Check that button IDs match exactly (case-sensitive)
- Make sure Dev Mode is enabled
- Check browser console for errors (F12)

### Images don't show
- Verify image URLs are correct
- Make sure images are uploaded to Wix Media Manager
- Check image permissions (should be public)

### Repeater doesn't populate
- Verify repeater ID is `projectsRepeater`
- Check that all element IDs inside repeater match the code
- Check browser console for errors

### Styling doesn't match
- Follow the styling guide carefully
- Use Wix's design panel to adjust
- Check responsive settings for mobile/tablet

## Need Help?

- Check the full `README.md` for detailed information
- Review Wix Velo documentation: https://www.wix.com/velo
- Wix Forum: https://www.wix.com/velo/forum

## Customization Ideas

- Add project detail pages
- Add search functionality
- Add sorting options (newest, oldest, etc.)
- Add animations when loading projects
- Add lightbox for image gallery
- Add share buttons for projects
