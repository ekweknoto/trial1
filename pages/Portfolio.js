// Wix Velo Code for Portfolio Page
// Add this code to your Wix page

import wixData from 'wix-data';
import wixWindow from 'wix-window';

// Configuration
const ITEMS_PER_PAGE = 6;
let currentFilter = 'all';
let currentPage = 1;
let allProjects = [];

// Sample project data (replace with your actual data or connect to Wix Data Collection)
const projectsData = [
    {
        _id: '1',
        title: 'TopGolf Premier SCBD Jakarta',
        category: 'Thermal Insulation',
        categorySlug: 'thermal-insulation',
        area: '5,000 m²',
        image: 'https://static.wixstatic.com/media/your-image-1.jpg',
        featured: true,
        order: 1
    },
    {
        _id: '2',
        title: 'RS. Makassar',
        category: 'PU Foam Inject',
        categorySlug: 'pu-foam-inject',
        area: '400 pintu',
        image: 'https://static.wixstatic.com/media/your-image-2.jpg',
        featured: true,
        order: 2
    },
    {
        _id: '3',
        title: 'Villa Lyvin Melasti',
        category: 'Thermal Insulation',
        categorySlug: 'thermal-insulation',
        area: '2,000 m²',
        image: 'https://static.wixstatic.com/media/your-image-3.jpg',
        featured: false,
        order: 3
    },
    {
        _id: '4',
        title: 'PT. KAI Kiaracondong Bandung',
        category: 'Thermal Insulation',
        categorySlug: 'thermal-insulation',
        area: '1,500 m²',
        image: 'https://static.wixstatic.com/media/your-image-4.jpg',
        featured: false,
        order: 4
    },
    {
        _id: '5',
        title: 'PT. Indonesia Lipolon Fibre System',
        category: 'Thermal Insulation',
        categorySlug: 'thermal-insulation',
        area: '1,200 m²',
        image: 'https://static.wixstatic.com/media/your-image-5.jpg',
        featured: false,
        order: 5
    },
    {
        _id: '6',
        title: 'Grand Indonesia - Fossil Store',
        category: 'Waterproofing',
        categorySlug: 'waterproofing',
        area: '450 m²',
        image: 'https://static.wixstatic.com/media/your-image-6.jpg',
        featured: false,
        order: 6
    },
    {
        _id: '7',
        title: 'Taman Safari Indonesia',
        category: 'PU Foam Spray',
        categorySlug: 'pu-foam-spray',
        area: '2,850 m²',
        image: 'https://static.wixstatic.com/media/your-image-7.jpg',
        featured: false,
        order: 7
    },
    {
        _id: '8',
        title: 'Smelter Manyar Freeport Gresik',
        category: 'PU Foam Inject',
        categorySlug: 'pu-foam-inject',
        area: '8,500 m²',
        image: 'https://static.wixstatic.com/media/your-image-8.jpg',
        featured: false,
        order: 8
    }
];

// Page ready event
$w.onReady(function () {
    allProjects = projectsData;
    setupFilterButtons();
    loadProjects();
});

// Setup filter button handlers
function setupFilterButtons() {
    // If using individual buttons
    if ($w('#btnAll')) {
        $w('#btnAll').onClick(() => filterProjects('all'));
    }
    if ($w('#btnPUFoamSpray')) {
        $w('#btnPUFoamSpray').onClick(() => filterProjects('pu-foam-spray'));
    }
    if ($w('#btnPUFoamInject')) {
        $w('#btnPUFoamInject').onClick(() => filterProjects('pu-foam-inject'));
    }
    if ($w('#btnWaterproofing')) {
        $w('#btnWaterproofing').onClick(() => filterProjects('waterproofing'));
    }
    if ($w('#btnIntumescentPaint')) {
        $w('#btnIntumescentPaint').onClick(() => filterProjects('intumescent-paint'));
    }
    if ($w('#btnThermalInsulation')) {
        $w('#btnThermalInsulation').onClick(() => filterProjects('thermal-insulation'));
    }

    // Load More button
    if ($w('#btnLoadMore')) {
        $w('#btnLoadMore').onClick(() => loadMoreProjects());
    }
}

// Filter projects by category
function filterProjects(category) {
    currentFilter = category;
    currentPage = 1;

    // Update button styles (optional - add active state)
    updateActiveButton(category);

    loadProjects();
}

// Update active button styling
function updateActiveButton(activeCategory) {
    const buttonMap = {
        'all': '#btnAll',
        'pu-foam-spray': '#btnPUFoamSpray',
        'pu-foam-inject': '#btnPUFoamInject',
        'waterproofing': '#btnWaterproofing',
        'intumescent-paint': '#btnIntumescentPaint',
        'thermal-insulation': '#btnThermalInsulation'
    };

    // Reset all buttons
    Object.values(buttonMap).forEach(btnId => {
        if ($w(btnId)) {
            $w(btnId).style.backgroundColor = '#FFFFFF';
            $w(btnId).style.color = '#000000';
        }
    });

    // Set active button
    const activeBtn = buttonMap[activeCategory];
    if (activeBtn && $w(activeBtn)) {
        $w(activeBtn).style.backgroundColor = '#8B1E1E'; // Dark red
        $w(activeBtn).style.color = '#FFFFFF';
    }
}

// Load projects into repeater
function loadProjects() {
    let filteredProjects = allProjects;

    // Filter by category
    if (currentFilter !== 'all') {
        filteredProjects = allProjects.filter(project =>
            project.categorySlug === currentFilter
        );
    }

    // Get projects for current page
    const startIndex = 0;
    const endIndex = currentPage * ITEMS_PER_PAGE;
    const projectsToShow = filteredProjects.slice(startIndex, endIndex);

    // Setup repeater
    $w('#projectsRepeater').data = projectsToShow;
    $w('#projectsRepeater').onItemReady(($item, itemData, index) => {
        // Set image
        $item('#projectImage').src = itemData.image;

        // Set badge (FEATURED or category label)
        if (itemData.featured) {
            $item('#projectBadge').text = 'FEATURED';
            $item('#projectBadge').show();
        } else {
            $item('#projectBadge').text = itemData.category.toUpperCase();
            $item('#projectBadge').show();
        }

        // Set title
        $item('#projectTitle').text = itemData.title;

        // Set category
        $item('#projectCategory').text = itemData.category;

        // Set area
        $item('#projectArea').text = itemData.area;

        // Optional: Add click handler to navigate to project details
        $item('#projectImage').onClick(() => {
            // Navigate to project detail page
            // wixLocation.to(`/project/${itemData._id}`);
        });
    });

    // Show/hide Load More button
    if (endIndex >= filteredProjects.length) {
        $w('#btnLoadMore').hide();
    } else {
        $w('#btnLoadMore').show();
    }
}

// Load more projects
function loadMoreProjects() {
    currentPage++;
    loadProjects();

    // Scroll to newly loaded items
    $w('#projectsRepeater').scrollTo();
}

// Optional: If you want to use Wix Data Collection instead of hardcoded data
// Uncomment and modify this function
/*
function loadProjectsFromDatabase() {
    let query = wixData.query("Projects")
        .ascending("order");

    if (currentFilter !== 'all') {
        query = query.eq("categorySlug", currentFilter);
    }

    query.find()
        .then(results => {
            allProjects = results.items;
            loadProjects();
        })
        .catch(err => {
            console.error("Error loading projects:", err);
        });
}
*/
