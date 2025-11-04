// UI Controls

const draggableElements = ['leaderboard', 'minimap', 'settings-panel'];
let dragState = { 
    isDragging: false, 
    element: null, 
    offsetX: 0, 
    offsetY: 0 
};

function loadDarkMode() {
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : '');
    document.getElementById('dark-mode-toggle').checked = isDarkMode;
}

function saveDarkMode(isDarkMode) {
    localStorage.setItem('darkMode', isDarkMode);
}

function loadElementPosition(element) {
    const elementId = element.id;
    const savedPosition = localStorage.getItem(`${elementId}-position`);
    
    if (savedPosition) {
        const { left, top } = JSON.parse(savedPosition);
        element.style.left = left;
        element.style.top = top;
        element.style.right = 'auto';
        element.style.bottom = 'auto';
    }
}

function saveElementPosition(element) {
    const elementId = element.id;
    const position = {
        left: element.style.left,
        top: element.style.top
    };
    localStorage.setItem(`${elementId}-position`, JSON.stringify(position));
}

function startDrag(e) {
    if (e.target.tagName === 'BUTTON' || 
        e.target.tagName === 'INPUT' || 
        e.target.closest('.toggle-switch')) {
        return;
    }
    
    e.preventDefault();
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
    e.stopPropagation();
    
    let newLeft = e.clientX - dragState.offsetX;
    let newTop = e.clientY - dragState.offsetY;
    
    const rect = dragState.element.getBoundingClientRect();
    const elementWidth = rect.width;
    const elementHeight = rect.height;
    
    newLeft = Math.max(0, Math.min(newLeft, window.innerWidth - elementWidth));
    newTop = Math.max(0, Math.min(newTop, window.innerHeight - elementHeight));
    
    dragState.element.style.left = `${newLeft}px`;
    dragState.element.style.top = `${newTop}px`;
    dragState.element.style.right = 'auto';
    dragState.element.style.bottom = 'auto';
}

function endDrag(e) {
    if (!dragState.isDragging || !dragState.element) return;
    
    e.preventDefault();
    e.stopPropagation();
    
    dragState.element.style.cursor = 'move';
    saveElementPosition(dragState.element);
    
    dragState.isDragging = false;
    dragState.element = null;
}

export function initUI() {
    const settingsIcon = document.getElementById('settings-icon');
    const settingsPanel = document.getElementById('settings-panel');
    const darkModeToggle = document.getElementById('dark-mode-toggle');

    loadDarkMode();

    draggableElements.forEach(elementId => {
        const element = document.getElementById(elementId);
        if (element) {
            element.style.cursor = 'move';
            element.addEventListener('mousedown', startDrag);
            loadElementPosition(element);
        }
    });
    
    document.addEventListener('mousemove', handleDrag);
    document.addEventListener('mouseup', endDrag);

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
