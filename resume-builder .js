let rbSelectedTemplate = 'professional'; // default

// Load saved data when page loads
window.addEventListener('load', () => {
  const saved = localStorage.getItem('rb-resumeData');
  if (saved) {
    const data = JSON.parse(saved);
    fillForm(data);
    generatePreviews(data);
  }
});

// Fill form helper
function fillForm(data) {
  document.getElementById('rb-name').value = data.name || '';
  document.getElementById('rb-email').value = data.email || '';
  document.getElementById('rb-phone').value = data.phone || '';
  document.getElementById('rb-summary').value = data.summary || '';
  document.getElementById('rb-education').value = data.education || '';
  document.getElementById('rb-experience').value = data.experience || '';
  document.getElementById('rb-projects').value = data.projects || '';
  document.getElementById('rb-skills').value = data.skills ? data.skills.join(',') : '';
  document.getElementById('rb-templateSelect').value = data.template || 'professional';
}

// Capitalize helper
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// Generate resume previews
function generatePreviews(data) {
  const templates = ['professional', 'modern', 'creative'];

  const clean = (text) => (text || '').replace(/test/gi, '').trim();

  templates.forEach(template => {
    const html = `
      <div class="resume ${template}">
        <h1>${clean(data.name)}</h1>
        <p><strong>Email:</strong> ${clean(data.email)}</p>
        <p><strong>Phone:</strong> ${clean(data.phone)}</p>

        ${clean(data.summary) ? `<h2>Summary</h2><p>${clean(data.summary).replace(/\n/g, '<br>')}</p>` : ''}
        ${clean(data.education) ? `<h2>Education</h2><p>${clean(data.education).replace(/\n/g, '<br>')}</p>` : ''}
        ${clean(data.experience) ? `<h2>Experience</h2><p>${clean(data.experience).replace(/\n/g, '<br>')}</p>` : ''}
        ${clean(data.projects) ? `<h2>Projects</h2><p>${clean(data.projects).replace(/\n/g, '<br>')}</p>` : ''}
        ${
          data.skills && data.skills.length > 0
            ? `<h2>Skills</h2><ul>${data.skills.map(s => `<li>${clean(s.trim())}</li>`).join('')}</ul>`
            : ''
        }
      </div>
    `;
    document.getElementById(`rb-preview${capitalize(template)}`).innerHTML = html;
  });

  addPreviewClickHandlers();
}

// Add click handlers to select a template preview
function addPreviewClickHandlers() {
  const templates = ['Professional', 'Modern', 'Creative'];
  templates.forEach(template => {
    const previewDiv = document.getElementById(`rb-preview${template}`);
    previewDiv.addEventListener('click', () => {
      templates.forEach(t => document.getElementById(`rb-preview${t}`).classList.remove('preview-selected'));
      previewDiv.classList.add('preview-selected');
      rbSelectedTemplate = template.toLowerCase();
      document.getElementById('rb-templateSelect').value = rbSelectedTemplate;
    });
  });
}

// Get all form data
function getFormData() {
  return {
    name: document.getElementById('rb-name').value,
    email: document.getElementById('rb-email').value,
    phone: document.getElementById('rb-phone').value,
    summary: document.getElementById('rb-summary').value,
    education: document.getElementById('rb-education').value,
    experience: document.getElementById('rb-experience').value,
    projects: document.getElementById('rb-projects').value,
    skills: document.getElementById('rb-skills').value.split(',').map(s => s.trim()).filter(Boolean),
    template: document.getElementById('rb-templateSelect').value
  };
}

// Auto-save as user types or changes template
document.querySelectorAll('#resume-builder input, #resume-builder textarea, #rb-templateSelect').forEach(el => {
  el.addEventListener('input', () => {
    const data = getFormData();
    localStorage.setItem('rb-resumeData', JSON.stringify(data));
    generatePreviews(data);
  });
});

// Download / Print Resume
document.getElementById('rb-downloadBtn').addEventListener('click', () => {
  const content = document.getElementById(`rb-preview${capitalize(rbSelectedTemplate)}`).innerHTML;
  const printWindow = window.open('', '', 'width=800,height=600');
  printWindow.document.write(`
    <html>
      <head>
        <title>Resume</title>
        <link rel="stylesheet" href="css/resume-builder.css">
      </head>
      <body>${content}</body>
    </html>
  `);
  printWindow.document.close();
  printWindow.print();
});

// Clear all fields, previews, and localStorage
document.getElementById('rb-clearBtn').addEventListener('click', () => {
  document.querySelectorAll('#resume-builder input, #resume-builder textarea').forEach(el => el.value = '');
  document.getElementById('rb-templateSelect').selectedIndex = 0;
  document.querySelectorAll('.resume-preview').forEach(preview => preview.innerHTML = '');
  localStorage.removeItem('rb-resumeData');
  rbSelectedTemplate = 'professional';
  alert('✅ All resume information has been cleared!');
});
