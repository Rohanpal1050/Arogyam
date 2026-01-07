const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Read the markdown file
const markdownContent = fs.readFileSync('PROJECT_FLOWCHART.md', 'utf8');

// Define diagram titles based on sections
const diagramTitles = [
    '01_system_architecture_overview',
    '02_authentication_flow',
    '03_patient_appointment_booking_flow',
    '04_patient_medicine_ordering_flow',
    '05_patient_lab_test_booking_flow',
    '06_patient_hospital_admission_flow',
    '07_patient_insurance_management_flow',
    '08_doctor_dashboard_availability_management',
    '09_doctor_prescription_management_flow',
    '10_hospital_workflows',
    '11_lab_assistant_workflows',
    '12_admin_workflows',
    '13_payment_processing_flow',
    '14_database_schema_relationships'
];

// Extract all mermaid diagrams
const mermaidRegex = /```mermaid\s*\n([\s\S]*?)\n```/g;
const diagrams = [];
let match;
let index = 0;

// Reset regex lastIndex
mermaidRegex.lastIndex = 0;

while ((match = mermaidRegex.exec(markdownContent)) !== null) {
    const diagramContent = match[1].trim();
    const title = diagramTitles[index] || `diagram_${index + 1}`;
    
    diagrams.push({
        title: title,
        content: diagramContent,
        index: index++
    });
}

// Create output directory
const outputDir = path.join(__dirname, 'flowchart-images');
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

console.log(`Found ${diagrams.length} diagrams to convert...\n`);

// Convert each diagram to PNG
diagrams.forEach((diagram, idx) => {
    const filename = diagram.title;
    const mmdPath = path.join(outputDir, `${filename}.mmd`);
    const pngPath = path.join(outputDir, `${filename}.png`);
    
    try {
        // Write mermaid file
        fs.writeFileSync(mmdPath, diagram.content, 'utf8');
        
        // Convert to PNG using mmdc
        console.log(`[${idx + 1}/${diagrams.length}] Converting: ${filename}...`);
        execSync(`mmdc -i "${mmdPath}" -o "${pngPath}" -b transparent -w 2400 -H 1800`, {
            stdio: 'inherit',
            cwd: __dirname
        });
        
        console.log(`✓ Created: ${filename}.png\n`);
    } catch (error) {
        console.error(`✗ Error converting ${filename}:`, error.message);
    }
});

// Create an HTML viewer for all flowcharts
const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Healthcare Platform - Flowchart Viewer</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            padding: 20px;
        }
        .container {
            max-width: 1400px;
            margin: 0 auto;
        }
        h1 {
            color: white;
            text-align: center;
            margin-bottom: 30px;
            font-size: 2.5em;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
        }
        .flowchart-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
            gap: 20px;
            margin-bottom: 30px;
        }
        .flowchart-card {
            background: white;
            border-radius: 10px;
            padding: 20px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .flowchart-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 6px 12px rgba(0,0,0,0.15);
        }
        .flowchart-card h2 {
            color: #333;
            margin-bottom: 15px;
            font-size: 1.3em;
            border-bottom: 2px solid #667eea;
            padding-bottom: 10px;
        }
        .flowchart-card img {
            width: 100%;
            height: auto;
            border-radius: 5px;
            cursor: pointer;
            transition: opacity 0.3s ease;
        }
        .flowchart-card img:hover {
            opacity: 0.9;
        }
        .modal {
            display: none;
            position: fixed;
            z-index: 1000;
            left: 0;
            top: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0,0,0,0.9);
            overflow: auto;
        }
        .modal-content {
            margin: auto;
            display: block;
            width: 90%;
            max-width: 1200px;
            margin-top: 50px;
            animation: zoom 0.3s;
        }
        @keyframes zoom {
            from {transform: scale(0)}
            to {transform: scale(1)}
        }
        .close {
            position: absolute;
            top: 15px;
            right: 35px;
            color: #f1f1f1;
            font-size: 40px;
            font-weight: bold;
            cursor: pointer;
        }
        .close:hover {
            color: #bbb;
        }
        .toc {
            background: white;
            border-radius: 10px;
            padding: 20px;
            margin-bottom: 30px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }
        .toc h2 {
            color: #333;
            margin-bottom: 15px;
        }
        .toc ul {
            list-style: none;
        }
        .toc li {
            margin: 10px 0;
        }
        .toc a {
            color: #667eea;
            text-decoration: none;
            font-weight: 500;
            transition: color 0.3s ease;
        }
        .toc a:hover {
            color: #764ba2;
            text-decoration: underline;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>🏥 Healthcare Platform - Flowchart Collection</h1>
        
        <div class="toc">
            <h2>📋 Table of Contents</h2>
            <ul>
${diagrams.map((d, idx) => {
    const title = d.title.replace(/_/g, ' ').replace(/\d+\s+/g, '').replace(/\b\w/g, l => l.toUpperCase());
    return `                <li><a href="#flowchart-${idx}">${idx + 1}. ${title}</a></li>`;
}).join('\n')}
            </ul>
        </div>

        <div class="flowchart-grid">
${diagrams.map((d, idx) => {
    const title = d.title.replace(/_/g, ' ').replace(/\d+\s+/g, '').replace(/\b\w/g, l => l.toUpperCase());
    return `            <div class="flowchart-card" id="flowchart-${idx}">
                <h2>${idx + 1}. ${title}</h2>
                <img src="${d.title}.png" alt="${title}" onclick="openModal('${d.title}.png')">
            </div>`;
}).join('\n')}
        </div>
    </div>

    <div id="modal" class="modal" onclick="this.style.display='none'">
        <span class="close" onclick="document.getElementById('modal').style.display='none'">&times;</span>
        <img class="modal-content" id="modal-img">
    </div>

    <script>
        function openModal(imgSrc) {
            const modal = document.getElementById('modal');
            const modalImg = document.getElementById('modal-img');
            modal.style.display = 'block';
            modalImg.src = imgSrc;
        }

        // Close modal on ESC key
        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape') {
                document.getElementById('modal').style.display = 'none';
            }
        });
    </script>
</body>
</html>`;

fs.writeFileSync(path.join(outputDir, 'index.html'), htmlContent, 'utf8');

console.log(`\n✓ Created HTML viewer: flowchart-images/index.html`);
console.log(`\nDone! Generated ${diagrams.length} flowchart images in 'flowchart-images' folder.`);
console.log(`\nTo view all flowcharts, open: flowchart-images/index.html in your browser.`);
