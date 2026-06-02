# Telecom Site DG & EB Master Data Collector MVP

A premium, highly-interactive Single-Page Web Application designed for telecom field teams to collect, review, and submit master infrastructure details for Diesel Generators (DG) and Electricity Boards (EB).

---

## 🌟 Core Features

### 1. Multi-Step Form Wizard (Field Team)
- Divided into 5 logical technical categories:
  1. **Basic Details**: SAP ID, Address, Technician selection, Rigger selection, Date.
  2. **Diesel Generator (DG)**: Manufacturer, Capacity (kVA), Engine Serial, and photo upload.
  3. **Battery Bank**: Battery Type, Quantity, Bank Serial, and photo upload.
  4. **Electricity Board (EB)**: Consumer Number, Sanctioned Load (kW), Meter Serial, and photo upload.
  5. **Maintenance**: Fuel top-up date and full Preventive Maintenance (PM) completed date.
- Real-time client validation prevents moving forward if required parameters are missing.

### 2. High-Fidelity Photo Upload & Interactive In-Browser Editor
- Drag-and-drop file zones with file format safety checks.
- Photos are parsed using HTML5 `FileReader` into local Base64 strings.
- **In-Browser Image Editor**: Technicians can preview, rotate (Left/Right by 90-degree steps), apply high-contrast filters to make serial number plates highly readable, or delete/re-upload photos right in the review step.
- Simulated canvas re-rendering outputs real cropped and rotated images back to `localStorage`!

### 3. Read-Only Preview & Editing (Before Submission Locks)
- Before submission, the technician is presented with a structured profile summary.
- The preview screen offers section-by-section edit controls.
- **Strict Locking Policy**: Once the technician clicks "Final Submit," the entry becomes locked. They cannot edit details or overwrite/resubmit that SAP ID unless it is rejected by an auditor.

### 4. Interactive Sandbox Role Switcher (Top Navigation)
- A floating pill system lets you cycle between roles instantly:
  - **Field Team**: Create entries, edit previews, submit.
  - **MIS Verifier / IE Auditor / IL Signoff**: View dynamic metrics dashboards, search/filter submissions, audit documents, approve, or reject (with predefined audit rejection templates).

### 5. Auditor Workflows (MIS, IE, IL)
- Interactive audit panel allows examining all submitted values and zoom-expanded validation photos side-by-side.
- Approvals lock the data for final ingestion.
- Rejections show a dialog letting reviewers pick predefined templates (e.g., *"Blurry Photo"* or *"Incorrect Meter Serial"*) and type corrective action comments.
- Rejection **immediately unlocks** the SAP ID so the field team can open, correct, and resubmit the entry!

### 6. Premium SheetJS Excel Export
- Fully integrated with the high-performance SheetJS (`xlsx`) library.
- Exports all records (Approved, Pending, and Rejected) into a formatted `.xlsx` workbook.
- Implements auto-column-width calculations to ensure columns never clip.

---

## 🚀 Running the Application

1. Open your browser and navigate directly to:
   [index.html](file:///C:/Users/user/.gemini/antigravity/scratch/telecom-data-collector/index.html)
2. No Node.js dependencies, compilation, or compilation runtimes are required! The SPA resolves all packages (FontAwesome, SheetJS, and custom Google Fonts) dynamically via high-speed CDNs.
3. The dashboard comes pre-populated with **3 mock site records** (Pending, Approved, and Rejected) so you can test all features and export capabilities immediately.
