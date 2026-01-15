# Wix Portfolio Project Layout

This project contains code and instructions to create a portfolio page with filtering and grid layout for your Wix website.

## Setup Instructions

### 1. Create Page Elements in Wix Editor

#### Navigation Filter Buttons
Create a **Repeater** or individual buttons:
- Element ID: `#categoryButtons`
- Button IDs within repeater: `#filterButton`

Or create individual buttons with these IDs:
- `#btnAll` - "Semua Proyek" (All Projects)
- `#btnPUFoamSpray` - "PU Foam Spray"
- `#btnPUFoamInject` - "PU Foam Inject"
- `#btnWaterproofing` - "Waterproofing"
- `#btnIntumescentPaint` - "Intumescent Paint"
- `#btnThermalInsulation` - "Thermal Insulation"

#### Project Cards Repeater
Create a **Repeater** element:
- Element ID: `#projectsRepeater`
- Inside the repeater, add:
  - **Image**: ID `#projectImage`
  - **Text**: ID `#projectBadge` (for "FEATURED" tag)
  - **Text**: ID `#projectTitle`
  - **Text**: ID `#projectCategory`
  - **Text**: ID `#projectArea`

#### Load More Button
Create a **Button**:
- Element ID: `#btnLoadMore`
- Text: "Load More Projects"

### 2. Add Velo Code

1. Enable Velo in your Wix site (Dev Mode)
2. Go to the page you created
3. Add the code from `pages/Portfolio.js` to your page code

### 3. Setup Database (Optional)

You can either:
- Use the hardcoded data in the code
- Create a Wix Data collection named "Projects" with the schema in `database/projects-schema.json`

## Features

- ✅ Category filtering
- ✅ Responsive grid layout
- ✅ Featured project badges
- ✅ Load more pagination
- ✅ Smooth animations
- ✅ Mobile responsive

## Customization

- Modify categories in the `categories` array
- Adjust items per page in `ITEMS_PER_PAGE` constant
- Update project data in the `projectsData` array
- Customize styling in Wix editor
