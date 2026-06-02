// ================= TELECOM SITE INFRASTRUCTURE COLLECTION ENGINE =================

// State Manager
const AppState = {
    activeRole: 'Field Team',
    activeStep: 1,
    submissions: [],
    formData: {
        sapId: '',
        submissionDate: '',
        technicianName: '',
        riggerName: '',
        siteAddress: '',
        towerType: '',
        dgMake: '',
        dgCapacity: '',
        dgSerial: '',
        dgTankCapacity: '',
        batteryType: '',
        batteryMake: '',
        batteryQty: '',
        batterySerial: '',
        ebConsumerNo: '',
        ebSanctionedLoad: '',
        ebMeterSerial: '',
        dgLastTopup: '',
        dgFullPm: '',
        photos: {
            dg: null,
            battery: null,
            eb: null
        },
        photoSources: {
            dg: 'Gallery',
            battery: 'Gallery',
            eb: 'Gallery'
        }
    },
    activeSubmission: null, // Currently viewed/edited submission
    editingPhotoSection: null, // Track which section photo is being edited
    currentUser: null,
    users: []
};

// Seed Mock Base64 Images for high-fidelity visualization in MVP
const MOCK_IMAGES = {
    dg: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'><rect width='100%' height='100%' fill='%23f1f5f9'/><circle cx='200' cy='150' r='60' fill='%236366f1' opacity='0.15'/><rect x='130' y='110' width='140' height='80' rx='8' fill='%234f46e5'/><text x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%23ffffff' font-family='sans-serif' font-weight='bold' font-size='15'>DG_VALIDATION.JPG</text><text x='50%25' y='62%25' dominant-baseline='middle' text-anchor='middle' fill='%23cbd5e1' font-family='sans-serif' font-size='11'>CUMMINS ENG-98741</text></svg>",
    battery: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'><rect width='100%' height='100%' fill='%23f1f5f9'/><circle cx='200' cy='150' r='60' fill='%2310b981' opacity='0.15'/><rect x='120' y='120' width='160' height='60' rx='5' fill='%23059669'/><text x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%23ffffff' font-family='sans-serif' font-weight='bold' font-size='15'>BATTERY_BANK_SERIAL.JPG</text><text x='50%25' y='62%25' dominant-baseline='middle' text-anchor='middle' fill='%23cbd5e1' font-family='sans-serif' font-size='11'>EXD-BAT-8821B</text></svg>",
    eb: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'><rect width='100%' height='100%' fill='%23f1f5f9'/><circle cx='200' cy='150' r='60' fill='%23f59e0b' opacity='0.15'/><rect x='150' y='100' width='100' height='100' rx='10' fill='%23d97706'/><text x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%23ffffff' font-family='sans-serif' font-weight='bold' font-size='15'>EB_METER_READING.JPG</text><text x='50%25' y='62%25' dominant-baseline='middle' text-anchor='middle' fill='%23cbd5e1' font-family='sans-serif' font-size='11'>MTR-1192 [30kW]</text></svg>"
};

// Seed Data (Synchronized with Today's Date dynamically to show Today's done counts perfectly!)
const todayDateStr = new Date().toISOString().split('T')[0];
const todayDateTimeStr = todayDateStr + " 10:45:22";

const SEED_SUBMISSIONS = [
    {
        sapId: "I-AP-LKO-ENB-4081",
        submissionDate: todayDateStr,
        submissionDateTime: todayDateTimeStr,
        technicianName: "Ramesh Kumar",
        riggerName: "Sunil Yadav",
        siteAddress: "Plot No. 42, Sector B, Aliganj, Lucknow, UP - 226024",
        towerType: "GBT",
        dgMake: "Cummins",
        dgCapacity: "62.5",
        dgSerial: "CUM-ENG-98741",
        dgTankCapacity: "200",
        batteryType: "Lead Acid (Vented)",
        batteryMake: "Exide",
        batteryQty: "2",
        batterySerial: "EXD-BAT-8821B",
        ebConsumerNo: "LKO-EB-741029",
        ebSanctionedLoad: "30",
        ebMeterSerial: "LNT-MTR-1192",
        dgLastTopup: "2026-05-28",
        dgFullPm: "2026-05-15",
        status: "Pending Verification",
        photos: {
            dg: MOCK_IMAGES.dg,
            battery: MOCK_IMAGES.battery,
            eb: MOCK_IMAGES.eb
        },
        photoSources: {
            dg: 'Camera',
            battery: 'Gallery',
            eb: 'Camera'
        },
        rejectionReason: "",
        rejectionRemarks: "",
        auditedBy: ""
    },
    {
        sapId: "I-AP-MUM-ESC-1025",
        submissionDate: "2026-05-28",
        submissionDateTime: "2026-05-28 14:30:11",
        technicianName: "Amit Sharma",
        riggerName: "Vijay Patil",
        siteAddress: "Near Telecom Hub, Sakinaka, Andheri East, Mumbai, MH - 400072",
        towerType: "RTT",
        dgMake: "Kirloskar",
        dgCapacity: "25",
        dgSerial: "KIR-ENG-0021A",
        dgTankCapacity: "120",
        batteryType: "SMF (Valve Regulated)",
        batteryMake: "Amaron",
        batteryQty: "4",
        batterySerial: "AMR-BAT-9931C",
        ebConsumerNo: "MUM-EB-992100",
        ebSanctionedLoad: "15",
        ebMeterSerial: "SEC-MTR-4421",
        dgLastTopup: "2026-05-20",
        dgFullPm: "2026-04-10",
        status: "Approved",
        photos: {
            dg: MOCK_IMAGES.dg,
            battery: MOCK_IMAGES.battery,
            eb: MOCK_IMAGES.eb
        },
        photoSources: {
            dg: 'Camera',
            battery: 'Camera',
            eb: 'Camera'
        },
        rejectionReason: "",
        rejectionRemarks: "",
        auditedBy: "MIS Auditor"
    },
    {
        sapId: "I-AP-NDL-COW-3022",
        submissionDate: "2026-05-30",
        submissionDateTime: "2026-05-30 09:15:40",
        technicianName: "Vikram Rathore",
        riggerName: "Karan Singh",
        siteAddress: "Metro Pillar 142, Karol Bagh, New Delhi, DL - 110005",
        towerType: "COW",
        dgMake: "Mahindra Powerol",
        dgCapacity: "15",
        dgSerial: "MAH-ENG-7731",
        dgTankCapacity: "100",
        batteryType: "SMF (Valve Regulated)",
        batteryMake: "Exide",
        batteryQty: "1",
        batterySerial: "EXD-BAT-4421",
        ebConsumerNo: "NDL-EB-221004",
        ebSanctionedLoad: "10",
        ebMeterSerial: "GEN-MTR-3011",
        dgLastTopup: "2026-05-25",
        dgFullPm: "2026-05-01",
        status: "Rejected",
        photos: {
            dg: MOCK_IMAGES.dg,
            battery: MOCK_IMAGES.battery,
            eb: MOCK_IMAGES.eb
        },
        photoSources: {
            dg: 'Gallery',
            battery: 'Gallery',
            eb: 'Gallery'
        },
        rejectionReason: "Blurry Photo / Labels not readable",
        rejectionRemarks: "The EB Meter reading photo is highly blurry. Cannot decipher the last digit. Please clean the meter glass and re-upload.",
        auditedBy: "IE Auditor"
    }
];

// Seed Mock Users list for real logins
const SEED_USERS = [
    {
        username: "tech1",
        password: "password123",
        role: "Field Team",
        status: "Approved",
        technicianName: "Ramesh Kumar",
        mobileNo: "9876543210",
        technicianLocation: "Lucknow, UP"
    },
    {
        username: "tech2",
        password: "password123",
        role: "Field Team",
        status: "Approved",
        technicianName: "Amit Sharma",
        mobileNo: "9876543211",
        technicianLocation: "Mumbai, MH"
    },
    {
        username: "mis1",
        password: "password123",
        role: "MIS",
        status: "Approved",
        technicianName: "MIS Auditor",
        mobileNo: "9876543212",
        technicianLocation: "Delhi, DL"
    },
    {
        username: "ie1",
        password: "password123",
        role: "IE",
        status: "Approved",
        technicianName: "IE Auditor",
        mobileNo: "9876543213",
        technicianLocation: "Chennai, TN"
    },
    {
        username: "il1",
        password: "password123",
        role: "IL",
        status: "Approved",
        technicianName: "IL Auditor",
        mobileNo: "9876543214",
        technicianLocation: "Kolkata, WB"
    }
];

// Initialize Portal
document.addEventListener("DOMContentLoaded", () => {
    // Load or Seed Submissions
    const localData = localStorage.getItem("telecom_submissions");
    if (localData) {
        let loaded = JSON.parse(localData);
        let migrated = false;
        loaded = loaded.map(s => {
            if (!s.sapId.startsWith("I-AP-")) {
                migrated = true;
                const parts = s.sapId.split("-");
                if (parts.length === 3) {
                    s.sapId = `I-AP-${parts[1]}-GBT-${parts[2]}`;
                } else {
                    s.sapId = `I-AP-${s.sapId}-GBT-9999`;
                }
            }
            return s;
        });
        AppState.submissions = loaded;
        if (migrated) {
            localStorage.setItem("telecom_submissions", JSON.stringify(loaded));
        }
    } else {
        AppState.submissions = SEED_SUBMISSIONS;
        localStorage.setItem("telecom_submissions", JSON.stringify(SEED_SUBMISSIONS));
    }

    // Load or Seed Users
    const localUsers = localStorage.getItem("telecom_users");
    if (localUsers) {
        AppState.users = JSON.parse(localUsers);
    } else {
        AppState.users = SEED_USERS;
        localStorage.setItem("telecom_users", JSON.stringify(SEED_USERS));
    }

    // Ensure session is completely logged out on startup
    logoutCurrentSession();
    resetFormState();
});

// Dynamic Site ID composite sync helper
function updateSapId() {
    const circleIn = document.getElementById("sapCircleCode");
    const optionIn = document.getElementById("sapSiteOption");
    const numberIn = document.getElementById("sapSiteNumber");
    const previewEl = document.getElementById("sapIdPreview");
    const hiddenEl = document.getElementById("sapId");
    
    if (!circleIn || !optionIn || !numberIn || !previewEl || !hiddenEl) return;
    
    const circle = circleIn.value.trim().toUpperCase();
    const option = optionIn.value;
    const number = numberIn.value.trim();
    
    const circlePart = circle || "____";
    const optionPart = option || "____";
    const numberPart = number || "____";
    
    const fullSapId = `I-AP-${circlePart}-${optionPart}-${numberPart}`;
    previewEl.innerText = fullSapId;
    
    if (circle && option && number) {
        hiddenEl.value = `I-AP-${circle}-${option}-${number}`;
    } else {
        hiddenEl.value = "";
    }
}

// Splits and parses a Site ID into Circle, Option, and Number inputs
function loadSapIdIntoInputs(sapId) {
    if (!sapId) return;
    
    const circleIn = document.getElementById("sapCircleCode");
    const optionIn = document.getElementById("sapSiteOption");
    const numberIn = document.getElementById("sapSiteNumber");
    
    if (!circleIn || !optionIn || !numberIn) return;
    
    if (sapId.startsWith("I-AP-")) {
        const parts = sapId.split("-"); // ["I", "AP", "LKO", "GBT", "4081"]
        if (parts.length >= 5) {
            circleIn.value = parts[2];
            optionIn.value = parts[3];
            numberIn.value = parts[4];
            updateSapId();
            return;
        }
    }
    
    // Fallback for older IDs (e.g. UP-LKO-4081)
    const parts = sapId.split("-");
    if (parts.length === 3) {
        circleIn.value = parts[1];
        optionIn.value = "GBT";
        numberIn.value = parts[2];
    } else {
        circleIn.value = sapId;
        optionIn.value = "GBT";
        numberIn.value = "";
    }
    updateSapId();
}

// Toast Utility
function showToast(message, type = 'info') {
    const container = document.getElementById("toastContainer");
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    
    let iconClass = 'fa-circle-info';
    if (type === 'success') iconClass = 'fa-circle-check';
    if (type === 'error') iconClass = 'fa-circle-xmark';
    if (type === 'warning') iconClass = 'fa-triangle-exclamation';

    toast.innerHTML = `
        <i class="fa-solid ${iconClass} toast-icon"></i>
        <span class="toast-msg">${message}</span>
    `;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'fadeOut 0.3s ease-out forwards';
        setTimeout(() => toast.remove(), 300);
    }, 4500);
}

// Global View Swapper
function switchView(viewId) {
    const views = document.querySelectorAll(".app-view");
    views.forEach(v => v.classList.remove("active"));
    
    const activeView = document.getElementById(viewId);
    if (activeView) activeView.classList.add("active");
    
    // Toggle post-login footer visibility
    const footer = document.getElementById("appFooter");
    if (footer) {
        if (viewId === 'authView') {
            footer.style.display = 'none';
        } else {
            footer.style.display = 'block';
        }
    }
}

// Route back to active role's dashboard dynamically
function goBackToDashboard() {
    if (AppState.activeRole === 'Field Team') {
        switchView('fieldTeamDashboardView');
    } else {
        switchView('approverDashboardView');
    }
}

// // Role Selector and View routing
function switchRole(role) {
    AppState.activeRole = role;
    
    // Update pills status
    const pills = document.querySelectorAll(".role-pill");
    pills.forEach(p => p.classList.remove("active"));
    
    const letterEl = document.getElementById("avatarLetter");
    const nameEl = document.getElementById("profileName");

    const pillField = document.getElementById("pill-field");
    const pillMis = document.getElementById("pill-mis");
    const pillIe = document.getElementById("pill-ie");
    const pillIl = document.getElementById("pill-il");

    if (role === 'Field Team') {
        if (pillField) pillField.classList.add("active");
        if (letterEl) letterEl.textContent = "FT";
        if (nameEl) nameEl.textContent = "Field Technician";
        
        // Show Field Team Dashboard
        switchView('fieldTeamDashboardView');
        refreshFieldTeamDashboard();
    } else {
        if (letterEl) letterEl.textContent = role;
        if (nameEl) nameEl.textContent = `${role} Auditor`;
        
        if (role === 'MIS' && pillMis) pillMis.classList.add("active");
        if (role === 'IE' && pillIe) pillIe.classList.add("active");
        if (role === 'IL' && pillIl) pillIl.classList.add("active");
        
        // Show Approver Dashboard
        switchView('approverDashboardView');
        refreshApproverDashboard();
    }
}

// Secure Logout Action
function logoutCurrentSession() {
    AppState.activeRole = 'Field Team';
    AppState.currentUser = null;
    
    // Clear login inputs
    const userIn = document.getElementById("loginUsername");
    const passIn = document.getElementById("loginPassword");
    if (userIn) userIn.value = '';
    if (passIn) passIn.value = '';
    
    // Hide navigation profile panel
    const profileRow = document.querySelector(".user-profile-row");
    if (profileRow) profileRow.style.display = "none";
    
    // Route back to gateway login portal
    switchView('authView');
    toggleAuthCard('login');
}

// Open Form Wizard View
function openNewEntryForm() {
    resetFormState();
    switchView('fieldTeamFormView');
    jumpToStep(1);
    showToast("New Data Entry Wizard loaded. Enter details manually.", "info");
}

// Field Team Dashboard Engine
function refreshFieldTeamDashboard() {
    const tableBody = document.getElementById("fieldTeamTableBody");
    const emptyState = document.getElementById("fieldTableEmptyState");
    tableBody.innerHTML = '';

    const filterVal = document.getElementById("fieldTeamNameFilter").value;

    // Sort to show pending first, then by date descending
    const sorted = [...AppState.submissions].sort((a,b) => {
        if (a.status === 'Pending Verification' && b.status !== 'Pending Verification') return -1;
        if (a.status !== 'Pending Verification' && b.status === 'Pending Verification') return 1;
        return new Date(b.submissionDate) - new Date(a.submissionDate);
    });

    let completedCount = 0;
    let approvedCount = 0;
    let rejectedCount = 0;
    let visibleRows = 0;

    sorted.forEach(row => {
        // Increment metrics based on full dataset (exclude drafts)
        if (row.status !== 'Draft') {
            completedCount++;
            if (row.status === 'Approved') approvedCount++;
            if (row.status === 'Rejected') rejectedCount++;
        }

        // Filter Field Team Name Wise
        if (filterVal !== 'All' && row.technicianName !== filterVal) return;

        visibleRows++;
        const tr = document.createElement("tr");
        
        let badgeClass = 'badge-pending';
        if (row.status === 'Approved') badgeClass = 'badge-approved';
        if (row.status === 'Rejected') badgeClass = 'badge-rejected';
        if (row.status === 'Draft') badgeClass = 'badge-draft';

        tr.innerHTML = `
            <td style="font-weight: 700; color: var(--accent); cursor: pointer; text-decoration: underline;" 
                onclick="openAuditPanel('${row.sapId}')" title="Click to view details">
                ${row.sapId}
            </td>
            <td>${row.submissionDateTime || row.submissionDate}</td>
            <td style="font-weight: 600;"><span class="tech-clickable-name" onclick="showTechProfilePopup('${row.technicianName}')" title="Click to view contact card">${row.technicianName}</span></td>
            <td><code style="color: var(--accent); cursor: pointer; text-decoration: underline;" onclick="event.stopPropagation(); openPhotoViewerDirect('${row.sapId}', 'dg')" title="Click to view DG Photo">${row.dgSerial}</code></td>
            <td><code style="color: var(--accent); cursor: pointer; text-decoration: underline;" onclick="event.stopPropagation(); openPhotoViewerDirect('${row.sapId}', 'eb')" title="Click to view EB Photo">${row.ebMeterSerial}</code></td>
            <td>
                <span class="badge ${badgeClass}">
                    <i class="fa-solid ${row.status === 'Approved' ? 'fa-circle-check' : row.status === 'Rejected' ? 'fa-circle-xmark' : row.status === 'Draft' ? 'fa-pencil-ruler' : 'fa-hourglass-half'}"></i> 
                    ${row.status === 'Pending Verification' ? 'Pending' : row.status}
                </span>
            </td>
            <td>
                <button class="table-action-btn" onclick="openAuditPanel('${row.sapId}')" title="View Full Details">
                    <i class="fa-solid fa-eye"></i>
                </button>
                ${row.status === 'Rejected' ? `
                    <button class="table-action-btn" onclick="editRejectedEntry('${row.sapId}')" title="Edit and Resubmit" style="margin-left: 6px; background-color: var(--danger-light); color: var(--danger); border-color: var(--danger-border);">
                        <i class="fa-solid fa-pen-to-square"></i>
                    </button>
                ` : (row.status === 'Approved' || row.status === 'Pending Verification') ? `
                    <button class="table-action-btn" onclick="requestEditFromDashboard('${row.sapId}')" title="Request Edit Access" style="margin-left: 6px; background-color: var(--warning-light); color: var(--warning); border-color: var(--warning-border);">
                        <i class="fa-solid fa-lock"></i>
                    </button>
                ` : row.status === 'Edit Requested' ? `
                    <button class="table-action-btn" disabled title="Edit Access Requested (Pending Approval)" style="margin-left: 6px; opacity: 0.6; background-color: var(--warning-light); color: var(--warning); border-color: var(--warning-border); cursor: not-allowed;">
                        <i class="fa-solid fa-hourglass-half fa-spin"></i>
                    </button>
                ` : row.status === 'Draft' ? `
                    <button class="table-action-btn" onclick="resumeDraftEntry('${row.sapId}')" title="Resume Draft Details" style="margin-left: 6px; background-color: #dbeafe; color: #2563eb; border-color: #bfdbfe;">
                        <i class="fa-solid fa-folder-open"></i>
                    </button>
                ` : ''}
            </td>
        `;
        tableBody.appendChild(tr);
    });

    // Update Counters
    document.getElementById("field-stat-completed").innerText = completedCount;
    document.getElementById("field-stat-approved").innerText = approvedCount;
    document.getElementById("field-stat-rejected").innerText = rejectedCount;

    if (visibleRows === 0) {
        emptyState.style.display = 'block';
    } else {
        emptyState.style.display = 'none';
    }
}

function filterFieldTeamTable() {
    refreshFieldTeamDashboard();
}

// Trigger edit loop for rejected entries
function editRejectedEntry(sapId) {
    const entry = AppState.submissions.find(s => s.sapId === sapId && s.status === 'Rejected');
    if (!entry) return;

    // Load entry values into HTML form inputs
    loadSapIdIntoInputs(entry.sapId);
    document.getElementById("submissionDate").value = entry.submissionDate;
    document.getElementById("technicianName").value = entry.technicianName;
    document.getElementById("riggerName").value = entry.riggerName;
    document.getElementById("siteAddress").value = entry.siteAddress;
    document.getElementById("towerType").value = entry.towerType || '';

    document.getElementById("dgMake").value = entry.dgMake;
    document.getElementById("dgCapacity").value = entry.dgCapacity;
    document.getElementById("dgSerial").value = entry.dgSerial;
    document.getElementById("dgTankCapacity").value = entry.dgTankCapacity || '';

    document.getElementById("batteryType").value = entry.batteryType;
    document.getElementById("batteryMake").value = entry.batteryMake || '';
    document.getElementById("batteryQty").value = entry.batteryQty;
    document.getElementById("batterySerial").value = entry.batterySerial;

    document.getElementById("ebConsumerNo").value = entry.ebConsumerNo;
    document.getElementById("ebSanctionedLoad").value = entry.ebSanctionedLoad;
    document.getElementById("ebMeterSerial").value = entry.ebMeterSerial;

    document.getElementById("dgLastTopup").value = entry.dgLastTopup;
    document.getElementById("dgFullPm").value = entry.dgFullPm;

    // Restore photos
    AppState.formData.photos = { ...entry.photos };
    AppState.formData.photoSources = { ...entry.photoSources };
    renderPhotoPreview("dg", entry.photos.dg);
    renderPhotoPreview("battery", entry.photos.battery);
    renderPhotoPreview("eb", entry.photos.eb);

    // Switch View
    switchView('fieldTeamFormView');
    jumpToStep(1);
    showToast(`Corrective entry loaded for rejected Site ${sapId}.`, "warning");
}

// Form Step Navigation Wizard
function jumpToStep(step) {
    // Validate prior steps before jumping forward
    if (step > AppState.activeStep) {
        for (let i = AppState.activeStep; i < step; i++) {
            if (!validateStep(i)) {
                showToast(`Please complete required fields in Step ${i} before proceeding.`, "warning");
                return;
            }
        }
    }
    
    AppState.activeStep = step;
    
    // Update step UI pills
    const pills = document.querySelectorAll(".form-step-pill");
    pills.forEach((p, idx) => {
        p.classList.remove("active");
        if (idx + 1 < step) {
            p.classList.add("completed");
        } else {
            p.classList.remove("completed");
        }
    });
    
    const targetPill = document.getElementById(`stepPill-${step}`);
    if (targetPill) targetPill.classList.add("active");
    
    // Switch active section card
    const sections = document.querySelectorAll(".form-step-section");
    sections.forEach(s => s.style.display = 'none');
    
    const activeSec = document.getElementById(`stepSection-${step}`);
    if (activeSec) activeSec.style.display = 'block';
    
    // Update window step text dynamically for window mode
    const stepTextEl = document.getElementById("windowStepText");
    if (stepTextEl) {
        stepTextEl.textContent = `Step ${step} of 5`;
    }
    
    // Form navigation buttons
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");
    
    if (step === 1) {
        prevBtn.style.visibility = 'hidden';
    } else {
        prevBtn.style.visibility = 'visible';
    }
    
    if (step === 5) {
        nextBtn.innerHTML = `Preview Entry <i class="fa-solid fa-square-check"></i>`;
    } else {
        nextBtn.innerHTML = `Next <i class="fa-solid fa-arrow-right"></i>`;
    }
}

function navigateStep(direction) {
    const target = AppState.activeStep + direction;
    if (target >= 1 && target <= 5) {
        jumpToStep(target);
    } else if (target > 5) {
        // Submit button clicked on last step
        if (validateStep(5)) {
            transitionToPreview();
        } else {
            showToast("Please fill all required maintenance details.", "warning");
        }
    }
}

// Basic form validation for single steps
function validateStep(step) {
    if (step === 1) {
        const sapId = document.getElementById("sapId").value.trim();
        const date = document.getElementById("submissionDate").value;
        const tech = document.getElementById("technicianName").value;
        const rigger = document.getElementById("riggerName").value;
        const addr = document.getElementById("siteAddress").value.trim();
        const tower = document.getElementById("towerType").value;
        
        return (sapId !== '' && date !== '' && tech !== '' && rigger !== '' && addr !== '' && tower !== '');
    }
    if (step === 2) {
        const make = document.getElementById("dgMake").value;
        const cap = document.getElementById("dgCapacity").value;
        const serial = document.getElementById("dgSerial").value.trim();
        const tank = document.getElementById("dgTankCapacity").value;
        const hasPhoto = AppState.formData.photos.dg !== null;
        
        return (make !== '' && cap !== '' && serial !== '' && tank !== '' && hasPhoto);
    }
    if (step === 3) {
        const type = document.getElementById("batteryType").value;
        const make = document.getElementById("batteryMake").value;
        const qty = document.getElementById("batteryQty").value;
        const serial = document.getElementById("batterySerial").value.trim();
        const hasPhoto = AppState.formData.photos.battery !== null;
        
        return (type !== '' && make !== '' && qty !== '' && serial !== '' && hasPhoto);
    }
    if (step === 4) {
        const consumer = document.getElementById("ebConsumerNo").value.trim();
        const load = document.getElementById("ebSanctionedLoad").value;
        const serial = document.getElementById("ebMeterSerial").value.trim();
        const hasPhoto = AppState.formData.photos.eb !== null;
        
        return (consumer !== '' && load !== '' && serial !== '' && hasPhoto);
    }
    if (step === 5) {
        const topup = document.getElementById("dgLastTopup").value;
        const pm = document.getElementById("dgFullPm").value;
        
        return (topup !== '' && pm !== '');
    }
    return true;
}

// Split File Upload Camera vs Gallery selectors
function triggerCameraCapture(section) {
    document.getElementById(`file-${section}-camera`).click();
}

function triggerGalleryUpload(section) {
    document.getElementById(`file-${section}-gallery`).click();
}

// Camera Capture handler with real-time GPS Geolocation watermark
function handleLiveFileSelect(input, section) {
    const file = input.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
        showToast("Invalid file type. Please record a camera image.", "error");
        return;
    }

    AppState.formData.photoSources[section] = 'Camera';
    showToast("Acquiring GPS Geolocation coordinates...", "info");

    // Request actual browser geolocation
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const coords = {
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude
                };
                watermarkImageWithGPS(file, section, coords);
            },
            (error) => {
                showToast("GPS Permission Denied. Overlaying default mock location.", "warning");
                // Mock coordinates default: Sakinaka Telecom Hub Mumbai
                const mockCoords = { latitude: 19.0760, longitude: 72.8777 };
                watermarkImageWithGPS(file, section, mockCoords);
            },
            { enableHighAccuracy: true, timeout: 6000 }
        );
    } else {
        showToast("Geolocation unsupported. Overlaying default mock location.", "warning");
        const mockCoords = { latitude: 19.0760, longitude: 72.8777 };
        watermarkImageWithGPS(file, section, mockCoords);
    }
}

// Geolocation watermarker on Canvas uploader
function watermarkImageWithGPS(file, section, coords) {
    const reader = new FileReader();
    reader.onload = function(e) {
        const img = new Image();
        img.onload = function() {
            const canvas = document.createElement("canvas");
            const ctx = canvas.getContext("2d");
            
            // Limit sizes to keep uploader base64 light
            const maxW = 1200;
            const scale = maxW / img.width;
            canvas.width = maxW;
            canvas.height = img.height * scale;
            
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            
            // Draw Geotag Dark Banner Bar
            const bannerH = 65;
            ctx.fillStyle = "rgba(15, 23, 42, 0.85)";
            ctx.fillRect(0, canvas.height - bannerH, canvas.width, bannerH);
            
            // Formatting watermarked texts
            ctx.font = "bold 20px 'Plus Jakarta Sans', sans-serif";
            ctx.fillStyle = "#10b981"; // Emerald green
            ctx.fillText("📷 VERIFIED LIVE CAMERA GPS VALIDATION", 24, canvas.height - 38);
            
            ctx.font = "500 16px 'Plus Jakarta Sans', sans-serif";
            ctx.fillStyle = "#f8fafc";
            
            const now = new Date();
            const dateStr = now.toISOString().split('T')[0] + " " + now.toTimeString().split(' ')[0];
            const latStr = coords.latitude >= 0 ? coords.latitude.toFixed(6) + "° N" : Math.abs(coords.latitude).toFixed(6) + "° S";
            const lonStr = coords.longitude >= 0 ? coords.longitude.toFixed(6) + "° E" : Math.abs(coords.longitude).toFixed(6) + "° W";
            
            ctx.fillText(`GPS: Lat ${latStr}, Lon ${lonStr} | Date-Time: ${dateStr}`, 24, canvas.height - 14);
            
            const finalBase64 = canvas.toDataURL("image/jpeg", 0.85);
            AppState.formData.photos[section] = finalBase64;
            renderPhotoPreview(section, finalBase64);
            
            showToast(`${section.toUpperCase()} Geotagged Live photo generated.`, "success");
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

// Gallery selection handler (sets flag as Gallery, skips coordinates watermarking)
function handleGalleryFileSelect(input, section) {
    const file = input.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
        showToast("Invalid file type. Please select an image.", "error");
        return;
    }

    AppState.formData.photoSources[section] = 'Gallery';

    const reader = new FileReader();
    reader.onload = function(e) {
        const base64Data = e.target.result;
        AppState.formData.photos[section] = base64Data;
        renderPhotoPreview(section, base64Data);
        showToast(`${section.toUpperCase()} photo selected from Phone Gallery (Unverified).`, "warning");
    };
    reader.readAsDataURL(file);
}

function renderPhotoPreview(section, base64Data) {
    const container = document.getElementById(`previewContainer-${section}`);
    if (!container) return;
    
    const isCamera = AppState.formData.photoSources[section] === 'Camera';
    const isFieldTeam = AppState.activeRole === 'Field Team';
    
    let bannerHtml = '';
    if (isCamera) {
        bannerHtml = `
            <div class="photo-source-banner verified">
                <i class="fa-solid fa-circle-check"></i>
                Live Camera Geotag Watermark Applied
            </div>
        `;
    } else if (!isFieldTeam) {
        // Show gallery warning banner ONLY at MIS, IE, IL level (auditor level)
        bannerHtml = `
            <div class="photo-source-banner warning">
                <i class="fa-solid fa-triangle-exclamation"></i>
                ⚠️ Photo uploaded from Phone Gallery. Live camera photo was not used!
            </div>
        `;
    }
    
    container.innerHTML = `
        <div class="photo-card">
            <img src="${base64Data}" alt="${section} validation photo" onclick="openPhotoViewer('${section}')" style="cursor: pointer;">
            <div class="photo-overlay">
                <button type="button" class="photo-action-btn" onclick="openPhotoViewer('${section}')"><i class="fa-solid fa-expand"></i></button>
                <button type="button" class="photo-action-btn" onclick="openPhotoEditor('${section}')"><i class="fa-solid fa-sliders"></i></button>
                <button type="button" class="photo-action-btn delete" onclick="deletePhoto('${section}')"><i class="fa-solid fa-trash-can"></i></button>
            </div>
        </div>
        ${bannerHtml}
    `;
}

function deletePhoto(section) {
    AppState.formData.photos[section] = null;
    AppState.formData.photoSources[section] = 'Gallery';
    document.getElementById(`previewContainer-${section}`).innerHTML = '';
    document.getElementById(`file-${section}-camera`).value = '';
    document.getElementById(`file-${section}-gallery`).value = '';
    showToast(`Removed photo for ${section.toUpperCase()}.`, "info");
}

// Dynamic Previews & Custom base64 manipulations
function openPhotoViewer(section, isAuditing = false) {
    const base64 = isAuditing ? AppState.activeSubmission.photos[section] : AppState.formData.photos[section];
    if (!base64) return;
    
    document.getElementById("viewerImage").src = base64;
    document.getElementById("imageModalTitle").innerText = `${section.toUpperCase()} Photo Validation Audit`;
    document.getElementById("viewerCaption").innerText = `High fidelity base64 sensor verification photograph for ${section.toUpperCase()} serial labels.`;
    
    openModal("imageDetailModal");
}

function openPhotoViewerDirect(sapId, section) {
    const record = AppState.submissions.find(s => s.sapId === sapId);
    if (!record) return;
    
    const base64 = record.photos[section];
    if (!base64) {
        showToast(`No photo uploaded for ${section.toUpperCase()}`, "warning");
        return;
    }
    
    document.getElementById("viewerImage").src = base64;
    document.getElementById("imageModalTitle").innerText = `${section.toUpperCase()} Photo Validation - Site ${sapId}`;
    document.getElementById("viewerCaption").innerText = `High fidelity validation photo associated with serial code or meter reading.`;
    
    openModal("imageDetailModal");
}

function openPhotoEditor(section) {
    AppState.editingPhotoSection = section;
    const base64 = AppState.formData.photos[section];
    if (!base64) return;
    
    document.getElementById("editorImage").src = base64;
    resetEditorEffects();
    openModal("imageEditModal");
}

let rotationAngle = 0;
let currentFilters = { contrast: 100, grayscale: 0 };

function rotateEditorImage(angle) {
    rotationAngle = (rotationAngle + angle) % 360;
    applyEditorTransforms();
}

function applyEditorFilter(filter) {
    if (filter === 'contrast') {
        currentFilters.contrast = currentFilters.contrast === 100 ? 150 : 100;
    }
    if (filter === 'grayscale') {
        currentFilters.grayscale = currentFilters.grayscale === 0 ? 100 : 0;
    }
    applyEditorTransforms();
}

function applyEditorTransforms() {
    const img = document.getElementById("editorImage");
    img.style.transform = `rotate(${rotationAngle}deg)`;
    img.style.filter = `contrast(${currentFilters.contrast}%) grayscale(${currentFilters.grayscale}%)`;
}

function resetEditorEffects() {
    rotationAngle = 0;
    currentFilters = { contrast: 100, grayscale: 0 };
    applyEditorTransforms();
}

function saveEditorEdits() {
    const section = AppState.editingPhotoSection;
    const img = document.getElementById("editorImage");
    
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const imageObj = new Image();
    
    imageObj.onload = function() {
        if (rotationAngle % 180 !== 0) {
            canvas.width = imageObj.height;
            canvas.height = imageObj.width;
        } else {
            canvas.width = imageObj.width;
            canvas.height = imageObj.height;
        }
        
        ctx.translate(canvas.width/2, canvas.height/2);
        ctx.rotate((rotationAngle * Math.PI) / 180);
        ctx.filter = `contrast(${currentFilters.contrast}%) grayscale(${currentFilters.grayscale}%)`;
        ctx.drawImage(imageObj, -imageObj.width/2, -imageObj.height/2);
        
        const newBase64 = canvas.toDataURL("image/jpeg");
        AppState.formData.photos[section] = newBase64;
        renderPhotoPreview(section, newBase64);
        
        closeModal("imageEditModal");
        showToast(`Adjusted photo saved successfully.`, "success");
    };
    
    imageObj.src = img.src;
}

// Transition from input fields to Read-Only Preview Panel
function transitionToPreview() {
    // Validate all steps fully before opening preview page
    for (let step = 1; step <= 5; step++) {
        if (!validateStep(step)) {
            showToast(`Form incomplete. Please complete all fields in Step ${step} before review.`, "warning");
            jumpToStep(step);
            return;
        }
    }

    // Populate temporary state
    AppState.formData.sapId = document.getElementById("sapId").value.trim().toUpperCase();
    AppState.formData.submissionDate = document.getElementById("submissionDate").value;
    AppState.formData.technicianName = document.getElementById("technicianName").value;
    AppState.formData.riggerName = document.getElementById("riggerName").value;
    AppState.formData.siteAddress = document.getElementById("siteAddress").value.trim();
    AppState.formData.towerType = document.getElementById("towerType").value;
    
    AppState.formData.dgMake = document.getElementById("dgMake").value;
    AppState.formData.dgCapacity = document.getElementById("dgCapacity").value;
    AppState.formData.dgSerial = document.getElementById("dgSerial").value.trim();
    AppState.formData.dgTankCapacity = document.getElementById("dgTankCapacity").value;
    
    AppState.formData.batteryType = document.getElementById("batteryType").value;
    AppState.formData.batteryMake = document.getElementById("batteryMake").value;
    AppState.formData.batteryQty = document.getElementById("batteryQty").value;
    AppState.formData.batterySerial = document.getElementById("batterySerial").value.trim();
    
    AppState.formData.ebConsumerNo = document.getElementById("ebConsumerNo").value.trim();
    AppState.formData.ebSanctionedLoad = document.getElementById("ebSanctionedLoad").value;
    AppState.formData.ebMeterSerial = document.getElementById("ebMeterSerial").value.trim();
    
    AppState.formData.dgLastTopup = document.getElementById("dgLastTopup").value;
    AppState.formData.dgFullPm = document.getElementById("dgFullPm").value;

    // Populate Preview elements
    document.getElementById("prev-sapId").innerText = AppState.formData.sapId;
    document.getElementById("prev-date").innerText = AppState.formData.submissionDate;
    document.getElementById("prev-technician").innerText = AppState.formData.technicianName;
    document.getElementById("prev-rigger").innerText = AppState.formData.riggerName;
    document.getElementById("prev-address").innerText = AppState.formData.siteAddress;
    document.getElementById("prev-towerType").innerText = AppState.formData.towerType;

    document.getElementById("prev-dgMake").innerText = AppState.formData.dgMake;
    document.getElementById("prev-dgCapacity").innerText = `${AppState.formData.dgCapacity} kVA`;
    document.getElementById("prev-dgSerial").innerText = AppState.formData.dgSerial;
    document.getElementById("prev-dgTankCapacity").innerText = `${AppState.formData.dgTankCapacity} Litres`;

    document.getElementById("prev-batteryType").innerText = AppState.formData.batteryType;
    document.getElementById("prev-batteryMake").innerText = AppState.formData.batteryMake;
    document.getElementById("prev-batteryQty").innerText = `${AppState.formData.batteryQty} Units`;
    document.getElementById("prev-batterySerial").innerText = AppState.formData.batterySerial;

    document.getElementById("prev-ebConsumerNo").innerText = AppState.formData.ebConsumerNo;
    document.getElementById("prev-ebSanctionedLoad").innerText = `${AppState.formData.ebSanctionedLoad} kW`;
    document.getElementById("prev-ebMeterSerial").innerText = AppState.formData.ebMeterSerial;

    document.getElementById("prev-dgLastTopup").innerText = AppState.formData.dgLastTopup;
    document.getElementById("prev-dgFullPm").innerText = AppState.formData.dgFullPm;

    // Gallery renderings
    renderGalleryPreview("prev-dgGallery", "dg");
    renderGalleryPreview("prev-batteryGallery", "battery");
    renderGalleryPreview("prev-ebGallery", "eb");

    switchView('fieldTeamPreviewView');
    showToast("Review entered data carefully before final lock.", "warning");
}

function renderGalleryPreview(containerId, section) {
    const el = document.getElementById(containerId);
    el.innerHTML = `
        <div class="preview-img-wrapper" onclick="openPhotoViewer('${section}', false)">
            <img src="${AppState.formData.photos[section]}" alt="${section} validation preview">
        </div>
    `;
}

function goBackToForm() {
    switchView('fieldTeamFormView');
}

function editSection(step) {
    goBackToForm();
    jumpToStep(step);
}

// Submission and Lock Operations
function submitFinalData() {
    const currentSapId = AppState.formData.sapId;
    const isAuditor = AppState.activeRole !== 'Field Team';
    
    // Find any existing entry with this SAP ID
    const existingIdx = AppState.submissions.findIndex(s => s.sapId === currentSapId);
    
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const dateTimeStr = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;

    const newRecord = {
        sapId: currentSapId,
        submissionDate: AppState.formData.submissionDate,
        submissionDateTime: dateTimeStr,
        technicianName: AppState.formData.technicianName,
        riggerName: AppState.formData.riggerName,
        siteAddress: AppState.formData.siteAddress,
        towerType: AppState.formData.towerType,
        dgMake: AppState.formData.dgMake,
        dgCapacity: AppState.formData.dgCapacity,
        dgSerial: AppState.formData.dgSerial,
        dgTankCapacity: AppState.formData.dgTankCapacity,
        batteryType: AppState.formData.batteryType,
        batteryMake: AppState.formData.batteryMake,
        batteryQty: AppState.formData.batteryQty,
        batterySerial: AppState.formData.batterySerial,
        ebConsumerNo: AppState.formData.ebConsumerNo,
        ebSanctionedLoad: AppState.formData.ebSanctionedLoad,
        ebMeterSerial: AppState.formData.ebMeterSerial,
        dgLastTopup: AppState.formData.dgLastTopup,
        dgFullPm: AppState.formData.dgFullPm,
        status: isAuditor ? "Approved" : "Pending Verification",
        photos: { ...AppState.formData.photos },
        photoSources: { ...AppState.formData.photoSources },
        rejectionReason: "",
        rejectionRemarks: "",
        auditedBy: isAuditor ? `${AppState.activeRole} Auditor` : ""
    };

    if (existingIdx !== -1) {
        if (isAuditor) {
            // Overwrite and update existing record for auditor (MIS/IE/IL)
            AppState.submissions[existingIdx] = newRecord;
            showToast(`Site Master "${currentSapId}" details overwritten and updated successfully.`, "success");
        } else {
            // Field Team: block duplicate SAP ID if not Rejected
            const existingRecord = AppState.submissions[existingIdx];
            if (existingRecord.status === 'Pending Verification' || existingRecord.status === 'Approved') {
                showToast(`Submission blocked! SAP ID "${currentSapId}" already has a ${existingRecord.status} record. Request a Rejection/Unlock to resubmit.`, "error");
                return;
            }
            // Overwrite rejected record
            AppState.submissions[existingIdx] = newRecord;
            showToast(`Corrective entry resubmitted for SAP ID "${currentSapId}".`, "success");
        }
    } else {
        // Add as a new entry
        AppState.submissions.push(newRecord);
        showToast(`Site Master entry successfully logged for SAP ID "${currentSapId}".`, "success");
    }

    localStorage.setItem("telecom_submissions", JSON.stringify(AppState.submissions));
    
    // Automatically reset state, refresh the dashboards, and route back to active role's dashboard
    resetFormState();
    
    if (isAuditor) {
        refreshApproverDashboard();
        switchView('approverDashboardView');
    } else {
        refreshFieldTeamDashboard();
        switchView('fieldTeamDashboardView');
    }
}

// Reset data entry forms
function resetFormState() {
    document.getElementById("masterForm").reset();
    AppState.formData.photos = { dg: null, battery: null, eb: null };
    AppState.formData.photoSources = { dg: 'Gallery', battery: 'Gallery', eb: 'Gallery' };
    
    // Clear SAP ID sub-fields
    const circleIn = document.getElementById("sapCircleCode");
    const optionIn = document.getElementById("sapSiteOption");
    const numberIn = document.getElementById("sapSiteNumber");
    if (circleIn) circleIn.value = '';
    if (optionIn) optionIn.value = '';
    if (numberIn) numberIn.value = '';
    
    const previewEl = document.getElementById("sapIdPreview");
    if (previewEl) previewEl.innerText = "I-AP-____-____-____";
    
    const dgPreview = document.getElementById("previewContainer-dg");
    const batPreview = document.getElementById("previewContainer-battery");
    const ebPreview = document.getElementById("previewContainer-eb");
    if (dgPreview) dgPreview.innerHTML = '';
    if (batPreview) batPreview.innerHTML = '';
    if (ebPreview) ebPreview.innerHTML = '';
    
    // Clear uploader inputs
    document.querySelectorAll(".file-input").forEach(el => el.value = '');
    
    // Set dates to today
    const today = new Date().toISOString().split('T')[0];
    document.getElementById("submissionDate").value = today;
    document.getElementById("dgLastTopup").value = today;
    document.getElementById("dgFullPm").value = today;
    
    AppState.activeStep = 1;
}

// Approver/Verifier Dashboard Engine
function refreshApproverDashboard() {
    const tableBody = document.getElementById("approverTableBody");
    const emptyState = document.getElementById("tableEmptyState");
    tableBody.innerHTML = '';
    
    // Sort so Pending and Edit Requested entries are at the top, then date
    const sorted = [...AppState.submissions].sort((a,b) => {
        const aPending = (a.status === 'Pending Verification' || a.status === 'Edit Requested');
        const bPending = (b.status === 'Pending Verification' || b.status === 'Edit Requested');
        if (aPending && !bPending) return -1;
        if (!aPending && bPending) return 1;
        return new Date(b.submissionDate) - new Date(a.submissionDate);
    });

    let visibleCount = 0;
    const filter = document.getElementById("statusFilter").value;
    const techFilter = document.getElementById("approverTeamFilter").value;
    const search = document.getElementById("tableSearch").value.trim().toLowerCase();

    // Compute Stat Metrics
    const todayStr = new Date().toISOString().split('T')[0];
    const metrics = { total: 0, pending: 0, approved: 0, rejected: 0, today: 0 };
    
    AppState.submissions.forEach(s => {
        if (s.status === 'Draft') return;

        metrics.total++;
        if (s.status === 'Pending Verification') metrics.pending++;
        if (s.status === 'Approved') metrics.approved++;
        if (s.status === 'Rejected') metrics.rejected++;
        
        // Show today entry done count
        const datePart = (s.submissionDateTime || s.submissionDate).split(' ')[0];
        if (datePart === todayStr) {
            metrics.today++;
        }
    });

    document.getElementById("stat-total").innerText = metrics.total;
    document.getElementById("stat-today").innerText = metrics.today;
    document.getElementById("stat-pending").innerText = metrics.pending;
    document.getElementById("stat-approved").innerText = metrics.approved;
    document.getElementById("stat-rejected").innerText = metrics.rejected;

    sorted.forEach(row => {
        if (row.status === 'Draft') return;

        // Status filter matching
        if (filter !== 'All' && row.status !== filter) return;
        
        // Technician filter matching
        if (techFilter !== 'All' && row.technicianName !== techFilter) return;
        
        // Search filter matching
        if (search !== '' && !row.sapId.toLowerCase().includes(search)) return;

        visibleCount++;
        const tr = document.createElement("tr");
        
        let badgeClass = 'badge-pending';
        if (row.status === 'Approved') badgeClass = 'badge-approved';
        if (row.status === 'Rejected') badgeClass = 'badge-rejected';

        tr.innerHTML = `
            <td style="font-weight: 700; color: var(--accent); cursor: pointer; text-decoration: underline;" 
                onclick="openAuditPanel('${row.sapId}')" title="Click to view details">
                ${row.sapId}
            </td>
            <td>${row.submissionDateTime || row.submissionDate}</td>
            <td style="font-weight: 600;"><span class="tech-clickable-name" onclick="showTechProfilePopup('${row.technicianName}')" title="Click to view contact card">${row.technicianName}</span></td>
            <td><code style="color: var(--accent); cursor: pointer; text-decoration: underline;" onclick="event.stopPropagation(); openPhotoViewerDirect('${row.sapId}', 'dg')" title="Click to view DG Photo">${row.dgSerial}</code></td>
            <td><code style="color: var(--accent); cursor: pointer; text-decoration: underline;" onclick="event.stopPropagation(); openPhotoViewerDirect('${row.sapId}', 'eb')" title="Click to view EB Photo">${row.ebMeterSerial}</code></td>
            <td>
                <span class="badge ${badgeClass}">
                    <i class="fa-solid ${row.status === 'Approved' ? 'fa-circle-check' : row.status === 'Rejected' ? 'fa-circle-xmark' : 'fa-hourglass-half'}"></i> 
                    ${row.status === 'Pending Verification' ? 'Pending' : row.status}
                </span>
            </td>
            <td>
                <button class="table-action-btn" onclick="openAuditPanel('${row.sapId}')" title="Audit and Verify">
                    <i class="fa-solid fa-magnifying-glass-chart"></i>
                </button>
            </td>
        `;
        
        tableBody.appendChild(tr);
    });

    if (visibleCount === 0) {
        emptyState.style.display = 'block';
    } else {
        emptyState.style.display = 'none';
    }
    
    // Refresh user approvals list for auditor
    refreshApprovalsList();
}

function filterApproverTable() {
    refreshApproverDashboard();
}

// Audit Review Details modal (Shared between Field Team Click and Approvers)
function openAuditPanel(sapId) {
    const record = AppState.submissions.find(s => s.sapId === sapId);
    if (!record) return;

    AppState.activeSubmission = record;

    document.getElementById("audit-sap-id").innerText = record.sapId;
    document.getElementById("detail-employee-name").innerHTML = `<span class="tech-clickable-name" onclick="showTechProfilePopup('${record.technicianName}')" title="Click to view contact card">${record.technicianName} (Technician)</span>`;
    document.getElementById("audit-technician-detail").innerHTML = `<span class="tech-clickable-name" onclick="showTechProfilePopup('${record.technicianName}')" title="Click to view contact card">${record.technicianName}</span>`;
    document.getElementById("audit-rigger").innerText = record.riggerName;
    document.getElementById("audit-date").innerText = record.submissionDateTime || record.submissionDate;
    document.getElementById("audit-towerType").innerText = record.towerType || 'N/A';

    document.getElementById("audit-dgMake").innerText = record.dgMake;
    document.getElementById("audit-dgCapacity").innerText = `${record.dgCapacity} kVA`;
    document.getElementById("audit-dgTankCapacity").innerText = `${record.dgTankCapacity || 'N/A'} Litres`;
    
    const dgSerialSpan = document.getElementById("audit-dgSerial");
    dgSerialSpan.innerText = record.dgSerial;
    dgSerialSpan.style.cursor = 'pointer';
    dgSerialSpan.style.color = 'var(--accent)';
    dgSerialSpan.style.textDecoration = 'underline';
    dgSerialSpan.title = 'Click to view DG Photo';
    dgSerialSpan.onclick = () => openPhotoViewerDirect(record.sapId, 'dg');

    document.getElementById("audit-batteryType").innerText = record.batteryType;
    document.getElementById("audit-batteryMake").innerText = record.batteryMake || 'N/A';
    document.getElementById("audit-batteryQty").innerText = record.batteryQty;
    
    const batSerialSpan = document.getElementById("audit-batterySerial");
    batSerialSpan.innerText = record.batterySerial;
    batSerialSpan.style.cursor = 'pointer';
    batSerialSpan.style.color = 'var(--accent)';
    batSerialSpan.style.textDecoration = 'underline';
    batSerialSpan.title = 'Click to view Battery Photo';
    batSerialSpan.onclick = () => openPhotoViewerDirect(record.sapId, 'battery');

    document.getElementById("audit-ebConsumerNo").innerText = record.ebConsumerNo;
    document.getElementById("audit-ebSanctionedLoad").innerText = `${record.ebSanctionedLoad} kW`;
    
    const ebSerialSpan = document.getElementById("audit-ebMeterSerial");
    ebSerialSpan.innerText = record.ebMeterSerial;
    ebSerialSpan.style.cursor = 'pointer';
    ebSerialSpan.style.color = 'var(--accent)';
    ebSerialSpan.style.textDecoration = 'underline';
    ebSerialSpan.title = 'Click to view EB Photo';
    ebSerialSpan.onclick = () => openPhotoViewerDirect(record.sapId, 'eb');

    document.getElementById("audit-dgLastTopup").innerText = record.dgLastTopup;
    document.getElementById("audit-dgFullPm").innerText = record.dgFullPm;

    // Render auditor photo previews
    renderAuditorGallery("audit-dgGallery", "dg");
    renderAuditorGallery("audit-batteryGallery", "battery");
    renderAuditorGallery("audit-ebGallery", "eb");

    // Dynamic warning alerts/verified checkmarks display based on phone gallery uploader
    renderPhotoSourceBanner("audit-dg-source-banner", record.photoSources ? record.photoSources.dg : 'Gallery');
    renderPhotoSourceBanner("audit-battery-source-banner", record.photoSources ? record.photoSources.battery : 'Gallery');
    renderPhotoSourceBanner("audit-eb-source-banner", record.photoSources ? record.photoSources.eb : 'Gallery');

    // Status Badge inside auditor view
    let badgeClass = 'badge-pending';
    if (record.status === 'Approved') badgeClass = 'badge-approved';
    if (record.status === 'Rejected') badgeClass = 'badge-rejected';
    
    document.getElementById("audit-status-badge").innerHTML = `
        <span class="badge ${badgeClass}">${record.status}</span>
    `;

    // Rejection log visibility
    const remarksEl = document.getElementById("audit-rejection-remarks");
    if (record.status === 'Rejected') {
        remarksEl.innerText = `[${record.rejectionReason}]: ${record.rejectionRemarks}`;
        remarksEl.style.color = 'var(--danger)';
    } else {
        remarksEl.innerText = 'No rejection logs present. Record healthy.';
        remarksEl.style.color = 'var(--text-muted)';
    }

    // Configure action buttons based on status AND current user role
    const rejectBtn = document.getElementById("auditActionRejectBtn");
    const approveBtn = document.getElementById("auditActionApproveBtn");
    const techRequestEditBtn = document.getElementById("techActionRequestEditBtn");
    const auditApproveEditBtn = document.getElementById("auditActionApproveEditBtn");
    const auditDenyEditBtn = document.getElementById("auditActionDenyEditBtn");
    const verifierMsg = document.getElementById("auditVerifierPill");

    // Default hide all edit-requested action buttons
    if (techRequestEditBtn) techRequestEditBtn.style.display = 'none';
    if (auditApproveEditBtn) auditApproveEditBtn.style.display = 'none';
    if (auditDenyEditBtn) auditDenyEditBtn.style.display = 'none';

    if (AppState.activeRole === 'Field Team') {
        // If logged in as Field Team, ALWAYS hide standard audit actions!
        rejectBtn.style.display = 'none';
        approveBtn.style.display = 'none';
        
        if (record.status === 'Approved' || record.status === 'Pending Verification') {
            if (techRequestEditBtn) {
                techRequestEditBtn.style.display = 'block';
                techRequestEditBtn.disabled = false;
                techRequestEditBtn.innerHTML = `<i class="fa-solid fa-lock-open"></i> Request Edit Access`;
            }
            verifierMsg.innerText = `Logged in as: Field Technician (Request Edit Access available)`;
        } else if (record.status === 'Edit Requested') {
            if (techRequestEditBtn) {
                techRequestEditBtn.style.display = 'block';
                techRequestEditBtn.disabled = true;
                techRequestEditBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Requested Edit Access (Pending)`;
            }
            verifierMsg.innerText = `Edit request pending approval from MIS/IE/IL verifier.`;
        } else {
            verifierMsg.innerText = `Logged in as: Field Technician (Status: ${record.status})`;
        }
    } else {
        // Logged in as MIS/IE/IL Auditor
        if (record.status === 'Pending Verification') {
            rejectBtn.style.display = 'block';
            approveBtn.style.display = 'block';
            verifierMsg.innerText = `Logged in as: ${AppState.activeRole} Verifier`;
        } else if (record.status === 'Edit Requested') {
            rejectBtn.style.display = 'none';
            approveBtn.style.display = 'none';
            if (auditApproveEditBtn) auditApproveEditBtn.style.display = 'block';
            if (auditDenyEditBtn) auditDenyEditBtn.style.display = 'block';
            verifierMsg.innerText = `Technician has requested EDIT unlock for this site.`;
        } else {
            rejectBtn.style.display = 'none';
            approveBtn.style.display = 'none';
            verifierMsg.innerText = `Audit locked. Status marked as: ${record.status}`;
        }
    }

    openModal("auditDetailModal");
}

function renderAuditorGallery(containerId, section) {
    const el = document.getElementById(containerId);
    el.innerHTML = `
        <div class="preview-img-wrapper" onclick="openPhotoViewer('${section}', true)">
            <img src="${AppState.activeSubmission.photos[section]}" alt="${section} audit view">
        </div>
    `;
}

// Banners display based on uploader source
function renderPhotoSourceBanner(containerId, source) {
    const el = document.getElementById(containerId);
    if (!el) return;
    
    el.innerHTML = '';
    const isFieldTeam = AppState.activeRole === 'Field Team';
    
    if (source === 'Camera') {
        el.innerHTML = `
            <div class="photo-source-banner verified" style="margin-top: 8px;">
                <i class="fa-solid fa-circle-check"></i>
                Verified: Live Camera Photo with GPS Tag coordinates.
            </div>
        `;
    } else if (!isFieldTeam) {
        // Show gallery warning ONLY at MIS, IE, IL level (auditor level)
        el.innerHTML = `
            <div class="photo-source-banner warning" style="margin-top: 8px;">
                <i class="fa-solid fa-triangle-exclamation"></i>
                ⚠️ Photo uploaded from Phone Gallery. Live camera photo was not used!
            </div>
        `;
    }
}

// Approval triggers
function approveSiteSubmission() {
    const sapId = AppState.activeSubmission.sapId;
    const target = AppState.submissions.find(s => s.sapId === sapId);
    
    if (target) {
        target.status = 'Approved';
        target.auditedBy = `${AppState.activeRole} Auditor`;
        localStorage.setItem("telecom_submissions", JSON.stringify(AppState.submissions));
        
        closeModal("auditDetailModal");
        refreshApproverDashboard();
        showToast(`Site Master "${sapId}" successfully APPROVED & LOCKED.`, "success");
    }
}

// Rejection Triggers
function triggerRejectFromAudit() {
    // Open rejection dialog
    document.getElementById("rejectionReason").value = "";
    document.getElementById("rejectionRemarks").value = "";
    openModal("rejectionModal");
}

function handleRejectionPreset(select) {
    const remarks = document.getElementById("rejectionRemarks");
    if (select.value && select.value !== 'Custom Reason') {
        remarks.value = `Site audit rejected due to: ${select.value}. Please rectify the uploaded parameters and resubmit.`;
    } else {
        remarks.value = "";
    }
}

function confirmRejection() {
    const reason = document.getElementById("rejectionReason").value;
    const remarks = document.getElementById("rejectionRemarks").value.trim();

    if (!reason || !remarks) {
        showToast("Please select a reason and enter remarks before rejecting.", "warning");
        return;
    }

    const sapId = AppState.activeSubmission.sapId;
    const target = AppState.submissions.find(s => s.sapId === sapId);

    if (target) {
        target.status = 'Rejected';
        target.rejectionReason = reason;
        target.rejectionRemarks = remarks;
        target.auditedBy = `${AppState.activeRole} Auditor`;
        
        localStorage.setItem("telecom_submissions", JSON.stringify(AppState.submissions));
        
        closeModal("rejectionModal");
        closeModal("auditDetailModal");
        refreshApproverDashboard();
        showToast(`Site Master "${sapId}" rejected. Unlocked for technician corrective action.`, "danger");
    }
}

// Edit Access Approval Workflows
function requestEditPermission() {
    const sapId = AppState.activeSubmission.sapId;
    const target = AppState.submissions.find(s => s.sapId === sapId);
    
    if (target) {
        target.previousStatus = target.status;
        target.status = 'Edit Requested';
        localStorage.setItem("telecom_submissions", JSON.stringify(AppState.submissions));
        
        closeModal("auditDetailModal");
        refreshFieldTeamDashboard();
        showToast(`Edit access requested for Site ${sapId}. Pending verifier approval.`, "warning");
    }
}

function requestEditFromDashboard(sapId) {
    const target = AppState.submissions.find(s => s.sapId === sapId);
    if (!target) return;
    
    const confirmReq = confirm(`Would you like to request EDIT access for Site ${sapId}? This will require approval from MIS/IE/IL.`);
    if (!confirmReq) return;
    
    target.previousStatus = target.status;
    target.status = 'Edit Requested';
    localStorage.setItem("telecom_submissions", JSON.stringify(AppState.submissions));
    
    refreshFieldTeamDashboard();
    showToast(`Edit access requested for Site ${sapId}. Pending verifier approval.`, "warning");
}

function approveEditUnlock() {
    const sapId = AppState.activeSubmission.sapId;
    const target = AppState.submissions.find(s => s.sapId === sapId);
    
    if (target) {
        target.status = 'Rejected';
        target.rejectionReason = 'Edit Access Approved';
        target.rejectionRemarks = 'Auditor approved your edit request. You can now modify and resubmit the site details.';
        target.auditedBy = `${AppState.activeRole} Auditor`;
        localStorage.setItem("telecom_submissions", JSON.stringify(AppState.submissions));
        
        closeModal("auditDetailModal");
        refreshApproverDashboard();
        showToast(`Edit unlock APPROVED for Site ${sapId}. Status set to Rejected/Unlocked.`, "success");
    }
}

function denyEditUnlock() {
    const sapId = AppState.activeSubmission.sapId;
    const target = AppState.submissions.find(s => s.sapId === sapId);
    
    if (target) {
        target.status = target.previousStatus || 'Approved';
        delete target.previousStatus;
        localStorage.setItem("telecom_submissions", JSON.stringify(AppState.submissions));
        
        closeModal("auditDetailModal");
        refreshApproverDashboard();
        showToast(`Edit unlock DENIED for Site ${sapId}. Status restored.`, "info");
    }
}

// Profile popup details modal trigger
function showTechProfilePopup(techName) {
    if (!techName) return;
    
    const user = AppState.users.find(u => u.technicianName === techName || u.username === techName);
    
    const nameEl = document.getElementById("tech-profile-name");
    const roleEl = document.getElementById("tech-profile-role");
    const mobileEl = document.getElementById("tech-profile-mobile");
    const locEl = document.getElementById("tech-profile-location");
    const userEl = document.getElementById("tech-profile-username");
    const avatarEl = document.getElementById("tech-profile-avatar");
    
    if (user) {
        if (nameEl) nameEl.textContent = user.technicianName;
        if (roleEl) roleEl.textContent = user.role === 'Field Team' ? 'Field Team Technician' : `${user.role} Auditor`;
        if (mobileEl) {
            mobileEl.textContent = `+91 ${user.mobileNo}`;
            mobileEl.href = `tel:${user.mobileNo}`;
        }
        if (locEl) locEl.textContent = user.technicianLocation || "Telecom Circle Noida";
        if (userEl) userEl.textContent = user.username;
        
        if (avatarEl) {
            const initials = user.technicianName.split(' ').map(n => n[0]).join('').substring(0, 2);
            avatarEl.textContent = initials || "FT";
        }
    } else {
        // Fallback for generic seeds
        if (nameEl) nameEl.textContent = techName;
        if (roleEl) roleEl.textContent = "Telecom Field Personnel";
        if (mobileEl) {
            mobileEl.textContent = "+91 98765 00112";
            mobileEl.href = "tel:9876500112";
        }
        if (locEl) locEl.textContent = "National Telecom Hub";
        if (userEl) userEl.textContent = "verifier_admin";
        if (avatarEl) {
            avatarEl.textContent = techName.substring(0, 2).toUpperCase();
        }
    }
    
    openModal("techProfileModal");
}

// Save partially completed site parameters as a Draft
function saveAsDraft() {
    const circle = document.getElementById("sapCircleCode").value.trim().toUpperCase();
    const option = document.getElementById("sapSiteOption").value;
    const number = document.getElementById("sapSiteNumber").value.trim();
    
    if (!circle || !option || !number) {
        showToast("Please enter the Circle, Classification Option, and Site Number in Step 1 to save as a draft.", "warning");
        jumpToStep(1);
        return;
    }
    
    updateSapId();
    const currentSapId = document.getElementById("sapId").value;
    
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const dateTimeStr = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;

    const draftRecord = {
        sapId: currentSapId,
        submissionDate: document.getElementById("submissionDate").value,
        submissionDateTime: dateTimeStr,
        technicianName: document.getElementById("technicianName").value || AppState.currentUser?.technicianName || "Ramesh Kumar",
        riggerName: document.getElementById("riggerName").value || "",
        siteAddress: document.getElementById("siteAddress").value.trim() || "",
        towerType: document.getElementById("towerType").value || "",
        dgMake: document.getElementById("dgMake").value || "",
        dgCapacity: document.getElementById("dgCapacity").value || "",
        dgSerial: document.getElementById("dgSerial").value.trim() || "",
        dgTankCapacity: document.getElementById("dgTankCapacity").value || "",
        batteryType: document.getElementById("batteryType").value || "",
        batteryMake: document.getElementById("batteryMake").value || "",
        batteryQty: document.getElementById("batteryQty").value || "",
        batterySerial: document.getElementById("batterySerial").value.trim() || "",
        ebConsumerNo: document.getElementById("ebConsumerNo").value.trim() || "",
        ebSanctionedLoad: document.getElementById("ebSanctionedLoad").value || "",
        ebMeterSerial: document.getElementById("ebMeterSerial").value.trim() || "",
        dgLastTopup: document.getElementById("dgLastTopup").value || "",
        dgFullPm: document.getElementById("dgFullPm").value || "",
        status: "Draft",
        draftStep: AppState.activeStep,
        photos: { ...AppState.formData.photos },
        photoSources: { ...AppState.formData.photoSources },
        rejectionReason: "",
        rejectionRemarks: "",
        auditedBy: ""
    };
    
    const existingIdx = AppState.submissions.findIndex(s => s.sapId === currentSapId);
    if (existingIdx !== -1) {
        AppState.submissions[existingIdx] = draftRecord;
    } else {
        AppState.submissions.push(draftRecord);
    }
    
    localStorage.setItem("telecom_submissions", JSON.stringify(AppState.submissions));
    showToast(`Draft site master data saved for "${currentSapId}".`, "success");
    
    resetFormState();
    refreshFieldTeamDashboard();
    switchView('fieldTeamDashboardView');
}

// Resumes editing a saved draft at its last active step
function resumeDraftEntry(sapId) {
    const entry = AppState.submissions.find(s => s.sapId === sapId && s.status === 'Draft');
    if (!entry) return;

    // Load entry values into form inputs
    loadSapIdIntoInputs(entry.sapId);
    document.getElementById("submissionDate").value = entry.submissionDate;
    document.getElementById("technicianName").value = entry.technicianName || '';
    document.getElementById("riggerName").value = entry.riggerName || '';
    document.getElementById("siteAddress").value = entry.siteAddress || '';
    document.getElementById("towerType").value = entry.towerType || '';

    document.getElementById("dgMake").value = entry.dgMake || '';
    document.getElementById("dgCapacity").value = entry.dgCapacity || '';
    document.getElementById("dgSerial").value = entry.dgSerial || '';
    document.getElementById("dgTankCapacity").value = entry.dgTankCapacity || '';

    document.getElementById("batteryType").value = entry.batteryType || '';
    document.getElementById("batteryMake").value = entry.batteryMake || '';
    document.getElementById("batteryQty").value = entry.batteryQty || '';
    document.getElementById("batterySerial").value = entry.batterySerial || '';

    document.getElementById("ebConsumerNo").value = entry.ebConsumerNo || '';
    document.getElementById("ebSanctionedLoad").value = entry.ebSanctionedLoad || '';
    document.getElementById("ebMeterSerial").value = entry.ebMeterSerial || '';

    document.getElementById("dgLastTopup").value = entry.dgLastTopup || '';
    document.getElementById("dgFullPm").value = entry.dgFullPm || '';

    // Restore photos
    AppState.formData.photos = { ...entry.photos };
    AppState.formData.photoSources = { ...entry.photoSources };
    
    // Render previews if photos are uploaded
    if (entry.photos.dg) renderPhotoPreview("dg", entry.photos.dg);
    else deletePhoto("dg");
    
    if (entry.photos.battery) renderPhotoPreview("battery", entry.photos.battery);
    else deletePhoto("battery");
    
    if (entry.photos.eb) renderPhotoPreview("eb", entry.photos.eb);
    else deletePhoto("eb");

    switchView('fieldTeamFormView');
    
    // Resume at step (default to 1)
    jumpToStep(entry.draftStep || 1);
    showToast(`Resumed draft site entry for ${sapId}.`, "info");
}

// Dynamic Excel Exporter with SheetJS Custom Formatting
function exportDataToExcel() {
    if (AppState.submissions.length === 0) {
        showToast("No data entries available to export.", "warning");
        return;
    }

    // Build elegant flat JSON array for Excel export
    const excelRows = AppState.submissions.map(s => ({
        "SAP ID": s.sapId,
        "Last Updated / Entry Date & Time": s.submissionDateTime || s.submissionDate,
        "Field Team Name (Technician)": s.technicianName,
        "Rigger Name": s.riggerName,
        "Site Address": s.siteAddress,
        "Tower Type": s.towerType || "N/A",
        "DG Make": s.dgMake,
        "DG Capacity (kVA)": s.dgCapacity,
        "DG Engine Serial No": s.dgSerial,
        "DG Tank Capacity (Litres)": s.dgTankCapacity || "N/A",
        "Battery Type": s.batteryType,
        "Battery Make": s.batteryMake || "N/A",
        "Battery Quantity": s.batteryQty,
        "Battery Serial No": s.batterySerial,
        "EB Consumer No": s.ebConsumerNo,
        "EB Sanctioned Load (kW)": s.ebSanctionedLoad,
        "EB Meter Serial No": s.ebMeterSerial,
        "DG Last Fuel Topup": s.dgLastTopup,
        "DG Full PM Date": s.dgFullPm,
        "Audit Status": s.status,
        "Audited By": s.auditedBy || "N/A",
        "Rejection Reason": s.rejectionReason || "N/A",
        "Rejection Remarks": s.rejectionRemarks || "N/A"
    }));

    // Create Worksheet
    const worksheet = XLSX.utils.json_to_sheet(excelRows);
    
    // Create Workbook
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Site Master Data");

    // Adjust column widths automatically to make it extremely premium
    const max_len = excelRows.reduce((prev, next) => {
        Object.keys(next).forEach((k, i) => {
            const val_len = next[k] ? next[k].toString().length : 0;
            const key_len = k.length;
            prev[i] = Math.max(prev[i] || 0, val_len, key_len);
        });
        return prev;
    }, []);
    
    worksheet["!cols"] = max_len.map(w => ({ wch: w + 3 }));

    // Download Sheet
    const dateStr = new Date().toISOString().split('T')[0];
    XLSX.writeFile(workbook, `Telecom_Site_Master_Data_${dateStr}.xlsx`);
    
    showToast("Excel spreadsheet successfully generated and downloaded.", "success");
}

// Modal open/close actions
function openModal(modalId) {
    document.getElementById(modalId).classList.add("active");
}

// Global modal closer that safely updates UI state if needed
function closeModal(modalId) {
    document.getElementById(modalId).classList.remove("active");
    if (modalId === 'auditDetailModal') {
        // Refresh whichever dashboard is active to make sure state stays perfectly synced
        if (AppState.activeRole === 'Field Team') {
            refreshFieldTeamDashboard();
        } else {
            refreshApproverDashboard();
        }
    }
}

// ================= AUTHENTICATION & REGISTRATION HANDLERS =================

// Toggle between Login and Signup Cards
function toggleAuthCard(type) {
    const loginCard = document.getElementById("loginCard");
    const signupCard = document.getElementById("signupCard");
    
    if (type === 'signup') {
        if (loginCard) loginCard.style.display = "none";
        if (signupCard) signupCard.style.display = "block";
    } else {
        if (loginCard) loginCard.style.display = "block";
        if (signupCard) signupCard.style.display = "none";
    }
}

// Handle User Login
function handleUserLogin() {
    const userVal = document.getElementById("loginUsername").value.trim();
    const passVal = document.getElementById("loginPassword").value;
    
    // Find matching user
    const user = AppState.users.find(u => u.username.toLowerCase() === userVal.toLowerCase());
    
    if (!user) {
        showToast("Access Denied! Username does not exist.", "error");
        return;
    }
    
    if (user.password !== passVal) {
        showToast("Access Denied! Incorrect password entered.", "error");
        return;
    }
    
    // Check if approved
    if (user.status !== 'Approved') {
        showToast("Login Blocked! Registration pending approval from MIS, IE, or IL.", "warning");
        return;
    }
    
    // Successfully authenticated
    AppState.currentUser = user;
    AppState.activeRole = user.role;
    
    // Update navbar avatar and display
    const profileRow = document.querySelector(".user-profile-row");
    if (profileRow) {
        profileRow.style.display = "flex";
        
        let letter = 'FT';
        if (user.role !== 'Field Team') {
            letter = user.role;
        }
        
        document.getElementById("avatarLetter").textContent = letter;
        document.getElementById("profileName").textContent = user.technicianName || `${user.role} Auditor`;
    }
    
    showToast(`Welcome back, ${user.technicianName}! Logged in as ${user.role}.`, "success");
    
    // Route dynamically to appropriate dashboard
    if (user.role === 'Field Team') {
        switchView('fieldTeamDashboardView');
        refreshFieldTeamDashboard();
    } else {
        switchView('approverDashboardView');
        refreshApproverDashboard();
    }
}

// Handle User Signup
function handleUserSignup() {
    const name = document.getElementById("signupTechName").value.trim();
    const mobile = document.getElementById("signupMobile").value.trim();
    const username = document.getElementById("signupUsername").value.trim();
    const pass = document.getElementById("signupPassword").value;
    const confirmPass = document.getElementById("signupConfirmPassword").value;
    const location = document.getElementById("signupLocation").value.trim();
    
    if (!name || !mobile || !username || !pass || !confirmPass || !location) {
        showToast("Please fill out all required fields.", "warning");
        return;
    }
    
    // Validate passwords match
    if (pass !== confirmPass) {
        showToast("Registration failed! Passwords do not match.", "error");
        return;
    }
    
    // Validate unique username
    const exists = AppState.users.some(u => u.username.toLowerCase() === username.toLowerCase());
    if (exists) {
        showToast("Username already taken! Please pick another one.", "error");
        return;
    }
    
    // Create new technician account (Pending approval)
    const newUser = {
        username: username,
        password: pass,
        role: "Field Team",
        status: "Pending Approval",
        technicianName: name,
        mobileNo: mobile,
        technicianLocation: location
    };
    
    AppState.users.push(newUser);
    localStorage.setItem("telecom_users", JSON.stringify(AppState.users));
    
    showToast("Registration request submitted! Awaiting approval from MIS/IE/IL verifier.", "success");
    
    // Reset form inputs
    document.getElementById("signupTechName").value = '';
    document.getElementById("signupMobile").value = '';
    document.getElementById("signupUsername").value = '';
    document.getElementById("signupPassword").value = '';
    document.getElementById("signupConfirmPassword").value = '';
    document.getElementById("signupLocation").value = '';
    
    // Route back to Login Panel
    toggleAuthCard('login');
}

// Auditor approvals list renderer
function refreshApprovalsList() {
    const approvalsCard = document.getElementById("approvalsSectionCard");
    const approvalsBody = document.getElementById("approvalsTableBody");
    const countBadge = document.getElementById("approvalsCountBadge");
    
    if (!approvalsBody) return;
    approvalsBody.innerHTML = '';
    
    // Get all pending technicians
    const pendingUsers = AppState.users.filter(u => u.role === 'Field Team' && u.status === 'Pending Approval');
    
    if (pendingUsers.length === 0) {
        if (approvalsCard) approvalsCard.style.display = 'none';
        return;
    }
    
    if (approvalsCard) approvalsCard.style.display = 'block';
    if (countBadge) countBadge.textContent = `${pendingUsers.length} Pending Approval`;
    
    pendingUsers.forEach(user => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td style="font-weight: 700; color: var(--text-primary);">${user.technicianName}</td>
            <td><code>${user.mobileNo}</code></td>
            <td style="font-weight: 600; color: var(--accent);">${user.username}</td>
            <td>${user.technicianLocation}</td>
            <td style="text-align: center;">
                <button class="table-action-btn" onclick="approveTechnicianUser('${user.username}')" title="Approve Registration" style="background-color: var(--success-light); color: var(--success); border-color: var(--success-border); margin-right: 6px;">
                    <i class="fa-solid fa-check"></i>
                </button>
                <button class="table-action-btn delete" onclick="rejectTechnicianUser('${user.username}')" title="Reject Request" style="background-color: var(--danger-light); color: var(--danger); border-color: var(--danger-border);">
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </td>
        `;
        approvalsBody.appendChild(tr);
    });
}

function approveTechnicianUser(username) {
    const user = AppState.users.find(u => u.username === username);
    if (user) {
        user.status = 'Approved';
        localStorage.setItem("telecom_users", JSON.stringify(AppState.users));
        showToast(`Technician account "${user.technicianName}" approved successfully! They can now log in.`, "success");
        refreshApprovalsList();
    }
}

function rejectTechnicianUser(username) {
    const userIdx = AppState.users.findIndex(u => u.username === username);
    if (userIdx !== -1) {
        const user = AppState.users[userIdx];
        AppState.users.splice(userIdx, 1);
        localStorage.setItem("telecom_users", JSON.stringify(AppState.users));
        showToast(`Registration request for "${user.technicianName}" rejected & deleted.`, "warning");
        refreshApprovalsList();
    }
}
