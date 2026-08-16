/* ==========================================
   WARDROBE WIZARD AI - FROSTED MESH REDESIGN LOGIC
   ========================================== */

// Application State Variables
let currentTab = 'upload'; // 'upload' or 'camera'
let activeStream = null;
let selectedFile = null; // Stores either File from input or Blob from camera capture
let activeImageURL = null; // Track object URLs to prevent memory leaks

// DOM Elements
const occasionSelect = document.getElementById('occasionSelect');
const btnAnalyze = document.getElementById('btnAnalyze');
const heroFrame = document.getElementById('heroFrame');
const imagePreview = document.getElementById('imagePreview');
const fileInput = document.getElementById('fileInput');
const btnClearPreview = document.getElementById('btnClearPreview');

// Layout Panes
const paneUpload = document.getElementById('paneUpload');
const paneCamera = document.getElementById('paneCamera');

// Control blocks
const uploadControls = document.getElementById('uploadControls');
const cameraControls = document.getElementById('cameraControls');
const cameraFallback = document.getElementById('cameraFallback');

// Camera streaming nodes
const cameraStream = document.getElementById('cameraStream');
const btnStartCamera = document.getElementById('btnStartCamera');
const hiddenCanvas = document.getElementById('hiddenCanvas');

// Results panel
const resultPanel = document.getElementById('resultPanel');
const resultThumbnail = document.getElementById('resultThumbnail');
const badgeOccasionText = document.getElementById('badgeOccasionText');
const resultScore = document.getElementById('resultScore');
const resultSuitability = document.getElementById('resultSuitability');
const gaugeProgressRing = document.getElementById('gaugeProgressRing');
const resultReasoning = document.getElementById('resultReasoning');
const valType = document.getElementById('valType');
const valColor = document.getElementById('valColor');
const valStyle = document.getElementById('valStyle');
const listWorks = document.getElementById('listWorks');
const listChanges = document.getElementById('listChanges');
const listTips = document.getElementById('listTips');
const optimizationMetadata = document.getElementById('optimizationMetadata');

// Scanning overlay
const scanningOverlay = document.getElementById('scanningOverlay');

// Initialize event listeners
document.addEventListener('DOMContentLoaded', () => {
    initOccasionPills();
    initDragAndDrop();
    initFileInput();
    initCameraControls();
    initSubmitButton();
    
    // Set default mode
    setMode('upload');
});

/* ==========================================
   OCCASION PILL SELECTOR LOGIC
   ========================================== */
function initOccasionPills() {
    const pills = document.querySelectorAll('.occasion-pill');
    
    pills.forEach(pill => {
        const isDefault = pill.getAttribute('data-value') === occasionSelect.value;
        togglePillStyle(pill, isDefault);

        pill.addEventListener('click', () => {
            const val = pill.getAttribute('data-value');
            occasionSelect.value = val;
            
            pills.forEach(p => togglePillStyle(p, false));
            togglePillStyle(pill, true);
        });
    });
}

function togglePillStyle(pill, isActive) {
    const activeClasses = ['bg-[#A855F7]/85', 'text-white', 'border', 'border-white/35', 'backdrop-blur-md', 'shadow-[0_4px_20px_rgba(168,85,247,0.4)]'];
    const inactiveClasses = ['bg-white/[0.03]', 'border', 'border-white/15', 'backdrop-blur-sm', 'text-[#BCC3D2]', 'hover:bg-white/10', 'hover:text-white', 'hover:border-white/25', 'shadow-[0_4px_15px_rgba(168,85,247,0.12)]'];

    if (isActive) {
        pill.classList.remove(...inactiveClasses);
        pill.classList.add(...activeClasses);
    } else {
        pill.classList.remove(...activeClasses);
        pill.classList.add(...inactiveClasses);
    }
}

/* ==========================================
   TAB / MODE SWITCHING LIFECYCLE
   ========================================== */
function setMode(mode) {
    currentTab = mode;
    clearPreview();
    
    if (mode === 'camera') {
        paneCamera.classList.remove('hidden');
        cameraControls.classList.remove('hidden');
        paneUpload.classList.add('hidden');
        uploadControls.classList.add('hidden');
        
        startCamera();
    } else {
        paneUpload.classList.remove('hidden');
        uploadControls.classList.remove('hidden');
        paneCamera.classList.add('hidden');
        cameraControls.classList.add('hidden');
        
        stopCamera();
    }
}

/* ==========================================
   DRAG & DROP / FILE INPUTS
   ========================================== */
function initDragAndDrop() {
    const events = ['dragenter', 'dragover'];
    events.forEach(eventName => {
        paneUpload.addEventListener(eventName, (e) => {
            e.preventDefault();
            e.stopPropagation();
            heroFrame.classList.add('bg-black/50');
        }, false);
    });

    const leaveEvents = ['dragleave', 'drop'];
    leaveEvents.forEach(eventName => {
        paneUpload.addEventListener(eventName, (e) => {
            e.preventDefault();
            e.stopPropagation();
            heroFrame.classList.remove('bg-black/50');
        }, false);
    });

    paneUpload.addEventListener('drop', (e) => {
        const files = e.dataTransfer.files;
        if (files && files.length > 0) {
            handleImageFile(files[0]);
        }
    });
}

function initFileInput() {
    fileInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files.length > 0) {
            handleImageFile(e.target.files[0]);
        }
    });

    btnClearPreview.addEventListener('click', (e) => {
        e.stopPropagation();
        clearPreview();
    });
}

function handleImageFile(file) {
    if (!file.type.startsWith('image/')) {
        showToast('Please upload a valid image file.');
        return;
    }

    if (file.size > 10 * 1024 * 1024) {
        showToast('Image size exceeds 10MB limit.');
        return;
    }

    selectedFile = file;

    if (activeImageURL) {
        URL.revokeObjectURL(activeImageURL);
    }

    activeImageURL = URL.createObjectURL(file);
    imagePreview.src = activeImageURL;
    
    // Toggle visual panels
    imagePreview.classList.remove('hidden');
    btnClearPreview.classList.remove('hidden');
    paneUpload.classList.add('hidden');
    paneCamera.classList.add('hidden');
    
    uploadControls.classList.remove('hidden');
    cameraControls.classList.add('hidden');
    
    btnAnalyze.disabled = false;
}

/* ==========================================
   LIVE CAMERA STREAMING HANDLERS
   ========================================== */
function initCameraControls() {
    btnStartCamera.addEventListener('click', startCamera);
    
    document.getElementById('btnCapture').addEventListener('click', () => {
        if (!activeStream) return;
        captureFrame();
    });
}

async function startCamera() {
    stopCamera();

    const constraints = {
        video: {
            facingMode: 'user',
            width: { ideal: 1280 },
            height: { ideal: 720 }
        },
        audio: false
    };

    try {
        const stream = await navigator.mediaDevices.getUserMedia(constraints);
        activeStream = stream;
        cameraStream.srcObject = stream;
        cameraStream.classList.remove('hidden');
        cameraFallback.classList.add('hidden');
    } catch (err) {
        console.error('Camera streaming failed:', err);
        cameraStream.classList.add('hidden');
        cameraFallback.classList.remove('hidden');
        showToast('Unable to open camera. Try uploading instead.');
    }
}

function stopCamera() {
    if (activeStream) {
        activeStream.getTracks().forEach(track => track.stop());
        activeStream = null;
    }
    cameraStream.srcObject = null;
    cameraStream.classList.add('hidden');
    cameraFallback.classList.remove('hidden');
}

function captureFrame() {
    try {
        const w = cameraStream.videoWidth;
        const h = cameraStream.videoHeight;

        if (w === 0 || h === 0) {
            showToast('Loading camera feed. Hold on.');
            return;
        }

        hiddenCanvas.width = w;
        hiddenCanvas.height = h;
        
        const ctx = hiddenCanvas.getContext('2d');
        ctx.drawImage(cameraStream, 0, 0, w, h);
        
        hiddenCanvas.toBlob((blob) => {
            if (blob) {
                const file = new File([blob], `snap_${Date.now()}.jpg`, { type: 'image/jpeg' });
                handleImageFile(file);
                stopCamera();
            }
        }, 'image/jpeg', 0.9);

    } catch (err) {
        console.error('Frame capture failure:', err);
        showToast('Snapshot capture failed: ' + err.message);
    }
}

/* ==========================================
   SUBMIT FORM TO BACKEND API
   ========================================== */
function initSubmitButton() {
    btnAnalyze.addEventListener('click', () => {
        if (!selectedFile) return;
        submitOutfit();
    });
}

async function submitOutfit() {
    // Show Loading states
    scanningOverlay.classList.remove('hidden');
    heroFrame.classList.add('animate-analyzing-glow');
    btnAnalyze.disabled = true;
    btnClearPreview.classList.add('hidden');
    document.querySelectorAll('.occasion-pill').forEach(pill => pill.disabled = true);

    const occasion = occasionSelect.value;
    const formData = new FormData();
    formData.append('image', selectedFile);
    formData.append('occasion', occasion);

    try {
        const response = await fetch('/api/analyze', {
            method: 'POST',
            body: formData
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Server error occurred.');
        }

        renderPastelResults(data, occasion);

    } catch (err) {
        console.error('Styling assessment failed:', err);
        showToast(err.message || 'An error occurred during verification.');
        
        btnAnalyze.disabled = false;
        btnClearPreview.classList.remove('hidden');
    } finally {
        scanningOverlay.classList.add('hidden');
        heroFrame.classList.remove('animate-analyzing-glow');
        document.querySelectorAll('.occasion-pill').forEach(pill => pill.disabled = false);
    }
}

/* ==========================================
   FROSTED MESH RESULTS CARD RENDER
   ========================================== */
function renderPastelResults(data, occasion) {
    resultPanel.classList.remove('hidden');
    resultThumbnail.src = activeImageURL;
    
    // Set labels
    badgeOccasionText.textContent = occasion;
    const fitLevel = data.match_assessment.fit_level || 'Good';
    resultSuitability.textContent = `${fitLevel} Match`;
    resultReasoning.textContent = data.match_assessment.reasoning || '';
    
    // Set style attributes chips
    valType.textContent = data.clothing_analysis.type || 'Garment';
    valColor.textContent = data.clothing_analysis.color || 'Tone';
    valStyle.textContent = data.clothing_analysis.style || 'Styling';

    // Score ring calculations
    const score = data.match_assessment.score || 0;
    resultScore.textContent = score;

    // Circumference for r=18 circle: 2 * PI * 18 = 113.1
    const circumference = 113.1;
    const offset = circumference - (score / 100) * circumference;
    gaugeProgressRing.style.strokeDashoffset = offset;
    
    // Keep visual ring as amber
    gaugeProgressRing.style.stroke = '#F59E0B'; // amberMatch
    
    // Set suitability score text color based on rating level
    resultSuitability.className = 'text-xs font-semibold';
    const lowerFit = fitLevel.toLowerCase();
    if (lowerFit.includes('excellent') || lowerFit.includes('good')) {
        resultSuitability.classList.add('text-[#2DD4BF]'); // teal
    } else if (lowerFit.includes('fair')) {
        resultSuitability.classList.add('text-[#FBBF24]'); // amber
    } else {
        resultSuitability.classList.add('text-rose-400'); // rose
    }

    // Populate checklist grids
    populateBulletList(listWorks, data.what_works);
    populateBulletList(listChanges, data.what_to_change);
    
    // Populate tips list
    listTips.innerHTML = '';
    const tips = data.styling_tips || [];
    if (tips.length === 0) {
        listTips.innerHTML = '<li class="flex items-start gap-2"><span class="text-pinkAccent mt-0.5">✦</span><span class="text-creamWhite">No stylist recommendations generated.</span></li>';
    } else {
        tips.slice(0, 3).forEach(tip => {
            const li = document.createElement('li');
            li.className = 'flex items-start gap-2';
            li.innerHTML = `<span class="text-pinkAccent mt-0.5">✦</span><span class="text-creamWhite">${tip}</span>`;
            listTips.appendChild(li);
        });
    }

    // Metadata details
    if (data.metadata) {
        optimizationMetadata.innerHTML = `
            <span>OPT: ${data.metadata.dimensions}</span>
            <span>•</span>
            <span>${data.metadata.size_reduction_pct}% COMPRESSED</span>
        `;
    }

    // Scroll to results panel
    resultPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function populateBulletList(listElement, items) {
    listElement.innerHTML = '';
    const cleanItems = items || [];
    if (cleanItems.length === 0) {
        listElement.innerHTML = '<li>None identified.</li>';
        return;
    }
    
    cleanItems.slice(0, 3).forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        listElement.appendChild(li);
    });
}

/* ==========================================
   CLEANERS & TOAST ERROR ALERTS
   ========================================== */
function clearPreview() {
    selectedFile = null;
    imagePreview.src = '';
    imagePreview.classList.add('hidden');
    btnClearPreview.classList.add('hidden');
    
    if (currentTab === 'camera') {
        paneCamera.classList.remove('hidden');
        cameraControls.classList.remove('hidden');
        paneUpload.classList.add('hidden');
        uploadControls.classList.add('hidden');
    } else {
        paneUpload.classList.remove('hidden');
        uploadControls.classList.remove('hidden');
        paneCamera.classList.add('hidden');
        cameraControls.classList.add('hidden');
    }

    btnAnalyze.disabled = true;
    
    if (activeImageURL) {
        URL.revokeObjectURL(activeImageURL);
        activeImageURL = null;
    }
}

function resetApp() {
    clearPreview();
    resultPanel.classList.add('hidden');
    fileInput.value = '';
    
    if (currentTab === 'camera') {
        startCamera();
    }
    
    // Scroll back to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showToast(msg) {
    const toast = document.getElementById('errorToast');
    const msgEl = document.getElementById('toastMessage');
    
    msgEl.textContent = msg;
    toast.classList.remove('hidden');
    
    setTimeout(() => {
        hideToast();
    }, 5000);
}

function hideToast() {
    const toast = document.getElementById('errorToast');
    toast.classList.add('hidden');
}
