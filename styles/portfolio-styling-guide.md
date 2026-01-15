# Portfolio Page Styling Guide

This guide will help you style your portfolio page in the Wix Editor to match the design.

## Page Layout

- **Page Width**: Full width
- **Background**: White (#FFFFFF)
- **Container**: Use a container with max-width of 1200px, centered

## Filter Buttons Section

### Container
- **Background**: White (#FFFFFF)
- **Padding**: 20px top and bottom
- **Border Bottom**: 1px solid #E5E5E5

### Buttons
- **Default State**:
  - Background: White (#FFFFFF)
  - Text Color: Black (#000000)
  - Border: 1px solid #E0E0E0
  - Border Radius: 25px (rounded pill shape)
  - Padding: 12px 24px
  - Font: 14px, Medium weight
  - Margin: 0 8px

- **Active/Selected State**:
  - Background: Dark Red (#8B1E1E) - adjust to match your brand
  - Text Color: White (#FFFFFF)
  - Border: None
  - Box Shadow: 0 2px 8px rgba(139, 30, 30, 0.2)

- **Hover State**:
  - Background: Light Gray (#F5F5F5)
  - Border: 1px solid #D0D0D0
  - Cursor: Pointer

## Projects Grid (Repeater)

### Repeater Settings
- **Layout**: Grid
- **Columns**: 3 columns on desktop, 2 on tablet, 1 on mobile
- **Gap**: 24px horizontal, 32px vertical
- **Margin**: 40px top, 40px bottom

### Project Card Container
- **Background**: White (#FFFFFF)
- **Border Radius**: 8px
- **Box Shadow**: 0 2px 12px rgba(0, 0, 0, 0.08)
- **Transition**: all 0.3s ease
- **Hover Effect**:
  - Box Shadow: 0 8px 24px rgba(0, 0, 0, 0.15)
  - Transform: translateY(-4px)

### Project Image
- **Width**: 100%
- **Height**: 280px (or maintain aspect ratio 16:9)
- **Object Fit**: Cover
- **Border Radius**: 8px 8px 0 0

### Badge (FEATURED/Category)
- **Position**: Absolute, top-left over image
- **Top**: 16px
- **Left**: 16px
- **Background**: Red (#D32F2F) for FEATURED, or category-specific colors
- **Text Color**: White (#FFFFFF)
- **Padding**: 6px 12px
- **Font**: 11px, Bold, Uppercase
- **Border Radius**: 4px
- **Letter Spacing**: 0.5px

### Project Info Container
- **Padding**: 20px
- **Background**: White

### Project Title
- **Font Size**: 18px
- **Font Weight**: Bold (700)
- **Color**: #1A1A1A
- **Margin Bottom**: 12px
- **Line Height**: 1.4

### Project Category
- **Font Size**: 13px
- **Color**: #666666
- **Margin Bottom**: 8px
- **Display**: Inline with bullet point (•)

### Project Area
- **Font Size**: 13px
- **Color**: #666666
- **Font Weight**: Regular

## Load More Button

- **Background**: White (#FFFFFF)
- **Text Color**: Dark Red (#8B1E1E)
- **Border**: 2px solid #8B1E1E
- **Border Radius**: 4px
- **Padding**: 14px 32px
- **Font**: 15px, Medium weight
- **Margin**: 60px auto
- **Display**: Block (centered)
- **Transition**: all 0.3s ease

### Hover State
- **Background**: Dark Red (#8B1E1E)
- **Text Color**: White (#FFFFFF)
- **Box Shadow**: 0 4px 12px rgba(139, 30, 30, 0.25)

## Responsive Design

### Tablet (768px - 1024px)
- Grid: 2 columns
- Font sizes: Reduce by 10%
- Padding: Reduce by 20%

### Mobile (< 768px)
- Grid: 1 column
- Filter buttons: Stack vertically or scroll horizontally
- Image height: 220px
- Padding: Reduce by 30%

## Color Palette (Customize to your brand)

- **Primary Red**: #8B1E1E (buttons, accents)
- **Featured Badge**: #D32F2F
- **Text Dark**: #1A1A1A
- **Text Medium**: #666666
- **Text Light**: #999999
- **Border**: #E0E0E0
- **Background**: #FFFFFF
- **Background Light**: #F9F9F9

## Custom CSS (Optional - Add via Wix Custom Code)

```css
/* Add this in Page Settings > Advanced > Custom Code */

/* Smooth animations for cards */
.project-card {
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.project-card:hover {
    transform: translateY(-4px);
}

/* Badge animation */
.project-badge {
    animation: fadeInDown 0.5s ease;
}

@keyframes fadeInDown {
    from {
        opacity: 0;
        transform: translateY(-10px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* Responsive grid adjustments */
@media (max-width: 768px) {
    .filter-buttons {
        overflow-x: auto;
        white-space: nowrap;
        -webkit-overflow-scrolling: touch;
    }
}
```

## Tips for Wix Editor

1. **Repeater Setup**:
   - Drag a Repeater element onto the page
   - Design the first item (it will be duplicated automatically)
   - Connect data to repeater via the code

2. **Image Optimization**:
   - Use WebP format for better performance
   - Recommended size: 800x600px minimum
   - Enable lazy loading in Wix settings

3. **Buttons**:
   - Use button groups or individual buttons
   - Apply consistent styling via the design panel
   - Use custom interactions for hover effects

4. **Mobile Optimization**:
   - Use Wix's mobile editor to adjust layout
   - Test on actual devices
   - Consider touch-friendly button sizes (min 44px height)
