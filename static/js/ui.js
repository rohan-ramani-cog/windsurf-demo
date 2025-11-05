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
    const savedPosition = localStorage.getItem(`${element.id}-position`);
    if (savedPosition) {
        const { top, left } = JSON.parse(savedPosition);
        element.style.top = `${top}px`;
        element.style.left = `${left}px`;
        element.style.right = '';
        element.style.bottom = '';
    }
}

function saveElementPosition(element) {
    const position = {
        top: parseInt(element.style.top) || element.offsetTop,
        left: parseInt(element.style.left) || element.offsetLeft
    };
    localStorage.setItem(`${element.id}-position`, JSON.stringify(position));
}

function startDrag(e) {
    if (e.target.tagName === 'BUTTON' || e.target.tagName === 'INPUT' || e.target.tagName === 'LABEL') {
        return;
    }
    
    e.preventDefault();
    e.stopPropagation();
    
    dragState.isDragging = true;
    dragState.element = e.currentTarget;
    dragState.offsetX = e.clientX - dragState.element.offsetLeft;
    dragState.offsetY = e.clientY - dragState.element.offsetTop;
    
    dragState.element.style.cursor = 'grabbing';
}

function handleDrag(e) {
    if (!dragState.isDragging || !dragState.element) return;
    
    e.preventDefault();
    
    const element = dragState.element;
    let newLeft = e.clientX - dragState.offsetX;
    let newTop = e.clientY - dragState.offsetY;
    
    const rect = element.getBoundingClientRect();
    const maxLeft = window.innerWidth - rect.width;
    const maxTop = window.innerHeight - rect.height;
    
    newLeft = Math.max(0, Math.min(newLeft, maxLeft));
    newTop = Math.max(0, Math.min(newTop, maxTop));
    
    element.style.left = `${newLeft}px`;
    element.style.top = `${newTop}px`;
    element.style.right = '';
    element.style.bottom = '';
}

function endDrag(e) {
    if (dragState.isDragging && dragState.element) {
        dragState.element.style.cursor = 'grab';
        saveElementPosition(dragState.element);
    }
    
    dragState.isDragging = false;
    dragState.element = null;
}

function initDraggableUI() {
    draggableElements.forEach(elementId => {
        const element = document.getElementById(elementId);
        if (!element) return;
        
        element.style.cursor = 'grab';
        
        const savedPosition = localStorage.getItem(`${element.id}-position`);
        if (savedPosition) {
            loadElementPosition(element);
        } else {
            const rect = element.getBoundingClientRect();
            element.style.top = `${rect.top}px`;
            element.style.left = `${rect.left}px`;
            element.style.right = '';
            element.style.bottom = '';
        }
        
        element.addEventListener('mousedown', startDrag);
    });
    
    document.addEventListener('mousemove', handleDrag);
    document.addEventListener('mouseup', endDrag);
}

export function initUI() {
    const settingsIcon = document.getElementById('settings-icon');
    const settingsPanel = document.getElementById('settings-panel');
    const darkModeToggle = document.getElementById('dark-mode-toggle');

    // Load dark mode preference
    loadDarkMode();
    
    initDraggableUI();

    // Toggle settings panel
    settingsIcon.addEventListener('click', (e) => {
        e.stopPropagation();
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
