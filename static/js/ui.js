// UI Controls

let minimapDragState = {
    isDragging: false,
    startX: 0,
    startY: 0,
    minimapStartX: 0,
    minimapStartY: 0
};

function loadDarkMode() {
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : '');
    document.getElementById('dark-mode-toggle').checked = isDarkMode;
}

function saveDarkMode(isDarkMode) {
    localStorage.setItem('darkMode', isDarkMode);
}

function loadMinimapPosition() {
    const savedPosition = localStorage.getItem('minimapPosition');
    if (savedPosition) {
        const { top, left } = JSON.parse(savedPosition);
        const minimap = document.getElementById('minimap');
        minimap.style.top = `${top}px`;
        minimap.style.left = `${left}px`;
    }
}

function saveMinimapPosition(top, left) {
    localStorage.setItem('minimapPosition', JSON.stringify({ top, left }));
}

function initMinimapDrag() {
    const minimap = document.getElementById('minimap');
    
    loadMinimapPosition();
    
    minimap.addEventListener('mousedown', (e) => {
        e.stopPropagation();
        
        minimapDragState.isDragging = true;
        minimapDragState.startX = e.clientX;
        minimapDragState.startY = e.clientY;
        
        const rect = minimap.getBoundingClientRect();
        minimapDragState.minimapStartX = rect.left;
        minimapDragState.minimapStartY = rect.top;
    });
    
    document.addEventListener('mousemove', (e) => {
        if (!minimapDragState.isDragging) return;
        
        const deltaX = e.clientX - minimapDragState.startX;
        const deltaY = e.clientY - minimapDragState.startY;
        
        const newLeft = minimapDragState.minimapStartX + deltaX;
        const newTop = minimapDragState.minimapStartY + deltaY;
        
        minimap.style.left = `${newLeft}px`;
        minimap.style.top = `${newTop}px`;
    });
    
    document.addEventListener('mouseup', () => {
        if (minimapDragState.isDragging) {
            const rect = minimap.getBoundingClientRect();
            saveMinimapPosition(rect.top, rect.left);
        }
        minimapDragState.isDragging = false;
    });
    
    minimap.addEventListener('click', (e) => {
        e.stopPropagation();
    });
}

export function initUI() {
    const settingsIcon = document.getElementById('settings-icon');
    const settingsPanel = document.getElementById('settings-panel');
    const darkModeToggle = document.getElementById('dark-mode-toggle');

    loadDarkMode();
    
    initMinimapDrag();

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
