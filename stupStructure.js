const fs = require('fs');
const path = require('path');

// Define folder structure
const structure = {
    'backend': {
        'src': {
            'controllers': {
                'userController.js': '',
                'marketController.js': '',
                'weatherController.js': '',
                'schemeController.js': '',
                'notificationController.js': '',
                'aiAssistantController.js': '',
                'cropDiagnosisController.js': ''
            },
            'services': {
                'userService.js': '',
                'marketService.js': '',
                'weatherService.js': '',
                'schemeService.js': '',
                'notificationService.js': '',
                'aiAssistantService.js': '',
                'cropDiagnosisService.js': ''
            },
            'models': {
                'User.js': '',
                'MarketData.js': '',
                'WeatherData.js': '',
                'SchemeInfo.js': ''
            },
            'routes': {
                'userRoutes.js': '',
                'marketRoutes.js': '',
                'weatherRoutes.js': '',
                'schemeRoutes.js': '',
                'notificationRoutes.js': '',
                'aiAssistantRoutes.js': '',
                'cropDiagnosisRoutes.js': ''
            },
            'middlewares': {
                'authMiddleware.js': ''
            },
            'config': {
                'dbConfig.js': '',
                'apiKeys.js': ''
            },
            'index.js': ''
        },
        '.env': '',
        'package.json': '',
        'README.md': ''
    },
    'frontend': {
        'public': {
            'index.html': ''
        },
        'src': {
            'components': {
                'Navbar.jsx': '',
                'Footer.jsx': ''
            },
            'pages': {
                'HomePage.jsx': '',
                'MarketDashboard.jsx': '',
                'WeatherForecast.jsx': '',
                'SchemeInfo.jsx': '',
                'NotificationCenter.jsx': '',
                'AiAssistant.jsx': '',
                'CropDiagnosis.jsx': ''
            },
            'services': {
                'marketAPI.js': '',
                'weatherAPI.js': '',
                'schemeAPI.js': '',
                'notificationAPI.js': '',
                'aiAssistantAPI.js': '',
                'cropDiagnosisAPI.js': ''
            },
            'store': {
                'userStore.js': '',
                'marketStore.js': ''
            },
            'assets': {
                'logo.png': ''
            },
            'App.jsx': '',
            'index.jsx': ''
        },
        '.env': '',
        'package.json': '',
        'tailwind.config.js': '',
        'README.md': ''
    },
    '.gitignore': '',
    'docker-compose.yml': '',
    'README.md': ''
};

// Helper function to recursively create folders and files
function createStructure(basePath, obj) {
    for (const key in obj) {
        const fullPath = path.join(basePath, key);

        if (typeof obj[key] === 'string') {
            fs.writeFileSync(fullPath, '');
        } else {
            if (!fs.existsSync(fullPath)) {
                fs.mkdirSync(fullPath);
            }
            createStructure(fullPath, obj[key]);
        }
    }
}

// Create the structure in current directory
createStructure(process.cwd(), structure);

console.log('Project folder structure created successfully.');
