// UI Controls

function loadDarkMode() {
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : '');
    document.getElementById('dark-mode-toggle').checked = isDarkMode;
}

function saveDarkMode(isDarkMode) {
    localStorage.setItem('darkMode', isDarkMode);
}

const dragState = {
    isDragging: false,
    element: null,
    offsetX: 0,
    offsetY: 0
};

const draggableElements = ['leaderboard', 'minimap', 'settings-panel'];

function loadElementPosition(element) {
    const elementId = element.id;
    const savedPos = localStorage.getItem(`${elementId}-position`);
    if (savedPos) {
        const pos = JSON.parse(savedPos);
        element.style.left = `${pos.x}px`;
        element.style.top = `${pos.y}px`;
        element.style.right = 'auto';
        element.style.bottom = 'auto';
    }
}

function saveElementPosition(element) {
    const elementId = element.id;
    const rect = element.getBoundingClientRect();
    const pos = {
        x: rect.left,
        y: rect.top
    };
    localStorage.setItem(`${elementId}-position`, JSON.stringify(pos));
}

function startDrag(e) {
    e.stopPropagation();
    
    dragState.isDragging = true;
    dragState.element = e.currentTarget;
    
    const rect = dragState.element.getBoundingClientRect();
    dragState.offsetX = e.clientX - rect.left;
    dragState.offsetY = e.clientY - rect.top;
    
    dragState.element.style.cursor = 'grabbing';
}

function handleDrag(e) {
    if (!dragState.isDragging || !dragState.element) return;
    
    e.preventDefault();
    
    const x = e.clientX - dragState.offsetX;
    const y = e.clientY - dragState.offsetY;
    
    dragState.element.style.left = `${x}px`;
    dragState.element.style.top = `${y}px`;
    dragState.element.style.right = 'auto';
    dragState.element.style.bottom = 'auto';
}

function endDrag(e) {
    if (!dragState.isDragging || !dragState.element) return;
    
    dragState.element.style.cursor = 'move';
    saveElementPosition(dragState.element);
    
    dragState.isDragging = false;
    dragState.element = null;
}

function initDraggableUI() {
    draggableElements.forEach(elementId => {
        const element = document.getElementById(elementId);
        if (element) {
            loadElementPosition(element);
            element.addEventListener('mousedown', startDrag);
        }
    });
    
    document.addEventListener('mousemove', handleDrag);
    document.addEventListener('mouseup', endDrag);
}

export function initUI() {
    initDraggableUI();
    const settingsIcon = document.getElementById('settings-icon');
    const settingsPanel = document.getElementById('settings-panel');
    const darkModeToggle = document.getElementById('dark-mode-toggle');

    // Load dark mode preference
    loadDarkMode();

    // Toggle settings panel
    settingsIcon.addEventListener('click', (e) => {
        e.stopPropagation();  // Prevent click from propagating to document
        settingsPanel.classList.toggle('visible');
    });

    // Close settings when clicking outside
    document.addEventListener('click', (e) => {
        if (!settingsPanel.contains(e.target) && settingsPanel.classList.contains('visible')) {
            settingsPanel.classList.remove('visible');
        }
    });

    // Prevent game controls when interacting with settings
    settingsPanel.addEventListener('click', (e) => {
        e.stopPropagation();
    });

    // Handle dark mode toggle
    darkModeToggle.addEventListener('change', (e) => {
        const isDarkMode = e.target.checked;
        document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : '');
        saveDarkMode(isDarkMode);
    });
}
