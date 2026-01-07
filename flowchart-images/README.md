# Healthcare Platform - Flowchart Images

This folder contains all the visual flowcharts for the Healthcare Platform project, generated from the Mermaid diagrams in `PROJECT_FLOWCHART.md`.

## 📁 Contents

### Flowchart Images (PNG Format)
1. **01_system_architecture_overview.png** - Overall system architecture showing frontend, backend, and external services
2. **02_authentication_flow.png** - Complete authentication and authorization flow
3. **03_patient_appointment_booking_flow.png** - Patient appointment booking workflow
4. **04_patient_medicine_ordering_flow.png** - Medicine ordering and delivery workflow
5. **05_patient_lab_test_booking_flow.png** - Lab test booking and report workflow
6. **06_patient_hospital_admission_flow.png** - Hospital admission request workflow
7. **07_patient_insurance_management_flow.png** - Insurance policy management and claims workflow
8. **08_doctor_dashboard_availability_management.png** - Doctor dashboard and availability management
9. **09_doctor_prescription_management_flow.png** - Prescription creation and management workflow
10. **10_hospital_workflows.png** - Hospital admin workflows for managing admissions
11. **11_lab_assistant_workflows.png** - Lab assistant workflows for test management
12. **12_admin_workflows.png** - Admin dashboard and system management workflows
13. **13_payment_processing_flow.png** - Payment processing with Razorpay integration
14. **14_database_schema_relationships.png** - Database ER diagram showing all relationships

## 🖥️ Viewing the Flowcharts

### Option 1: HTML Viewer (Recommended)
Open `index.html` in your web browser to view all flowcharts in an interactive gallery:
- Click on any flowchart to view it in full size
- Use the table of contents to navigate quickly
- Click anywhere or press ESC to close the full-size view

### Option 2: Direct Image Viewing
Open any PNG file directly in an image viewer or browser.

## 🔄 Regenerating Images

If you need to regenerate the images after modifying `PROJECT_FLOWCHART.md`, run:

```bash
node generate-flowchart-images.js
```

This will:
- Extract all Mermaid diagrams from the markdown file
- Convert each diagram to a high-resolution PNG image (2400x1800px)
- Update the HTML viewer
- Create individual `.mmd` files for reference

## 📋 Image Specifications

- **Format**: PNG
- **Resolution**: 2400x1800 pixels
- **Background**: Transparent
- **Format**: Generated using Mermaid CLI (mmdc)

## 📝 Notes

- All diagrams are generated from the source Mermaid code in `PROJECT_FLOWCHART.md`
- The images are optimized for viewing and printing
- Each image corresponds to a section in the main flowchart document
- The HTML viewer provides an easy way to browse all flowcharts together
