const fs = require('fs');
const path = require('path');

// List of dashboard files to update
const dashboardFiles = [
  'DoctorDashboard.tsx',
  'PatientDashboard.tsx',
  'AdminDashboard.tsx',
  'LabAssistantDashboard.tsx'
];

// Base directory for frontend pages
const pagesDir = path.join(__dirname, 'frontend', 'src', 'pages');

// Function to add LogoutButton import
function addImport(content) {
  // Check if import already exists
  if (content.includes("import LogoutButton from '../components/LogoutButton'")) {
    return content;
  }
  
  // Find the last import statement
  const importRegex = /import .+ from .+;/g;
  const imports = content.match(importRegex) || [];
  
  if (imports.length === 0) {
    return `import LogoutButton from '../components/LogoutButton';\n${content}`;
  }
  
  const lastImport = imports[imports.length - 1];
  const lastImportIndex = content.lastIndexOf(lastImport) + lastImport.length;
  
  // Insert the LogoutButton import after the last import
  return (
    content.substring(0, lastImportIndex) +
    "\nimport LogoutButton from '../components/LogoutButton';" +
    content.substring(lastImportIndex)
  );
}

// Function to add LogoutButton component
function addLogoutButton(content) {
  // Look for a header section with user welcome
  const headerRegex = /(<div[^>]*>\s*<h1[^>]*>[^<]*Dashboard[^<]*<\/h1>\s*<div[^>]*>\s*<p[^>]*>Welcome[^<]*<\/p>\s*<p[^>]*>[^<]*<\/p>\s*<\/div>\s*<\/div>)/;
  const headerMatch = content.match(headerRegex);
  
  if (headerMatch) {
    const headerSection = headerMatch[1];
    const updatedHeader = headerSection.replace(
      /(<div[^>]*>\s*<p[^>]*>Welcome[^<]*<\/p>\s*<p[^>]*>[^<]*<\/p>\s*<\/div>)/,
      `<div className="flex items-center space-x-4">\n              <div className="text-right">\n                <p className="text-sm text-gray-500">Welcome,</p>\n                <p className="text-lg font-medium text-gray-900">{user?.firstName} {user?.lastName}</p>\n              </div>\n              <LogoutButton />\n            </div>`
    );
    
    return content.replace(headerSection, updatedHeader);
  }
  
  // If no match found, try a more generic approach
  const genericHeaderRegex = /(<h1[^>]*>[^<]*Dashboard[^<]*<\/h1>)/;
  const genericMatch = content.match(genericHeaderRegex);
  
  if (genericMatch) {
    const headerElement = genericMatch[1];
    const headerIndex = content.indexOf(headerElement) + headerElement.length;
    
    return (
      content.substring(0, headerIndex) +
      '\n            <div className="ml-auto">\n              <LogoutButton />\n            </div>' +
      content.substring(headerIndex)
    );
  }
  
  return content;
}

// Process each dashboard file
dashboardFiles.forEach(filename => {
  const filePath = path.join(pagesDir, filename);
  
  // Check if file exists
  if (!fs.existsSync(filePath)) {
    console.log(`File not found: ${filePath}`);
    return;
  }
  
  // Read file content
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Add import statement
  content = addImport(content);
  
  // Add LogoutButton component
  content = addLogoutButton(content);
  
  // Write updated content back to file
  fs.writeFileSync(filePath, content, 'utf8');
  
  console.log(`Updated ${filename}`);
});

console.log('Dashboard updates completed!');