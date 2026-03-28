/* =============================================
   ResumeForge – Complete JavaScript Logic
   ============================================= */

let currentTemplate = 1;
let zoomLevel = 1;
let photoDataURL = '';

// ===== EDUCATION =====
let educations = [];
function addEducation() {
  const id = Date.now();
  educations.push({ id, degree: '', school: '', year: '', grade: '', desc: '' });
  renderEducationForms();
  updatePreview();
}
function removeEducation(id) {
  educations = educations.filter(e => e.id !== id);
  renderEducationForms();
  updatePreview();
}
function renderEducationForms() {
  const container = document.getElementById('educationList');
  container.innerHTML = educations.map(e => `
    <div class="dynamic-item" id="edu-${e.id}">
      <button class="remove-btn" onclick="removeEducation(${e.id})"><i class="fa fa-times"></i></button>
      <div class="dynamic-item-grid">
        <div class="form-group">
          <label>Degree / Certificate</label>
          <input type="text" placeholder="B.Tech Computer Science" value="${e.degree}"
            oninput="educations.find(x=>x.id===${e.id}).degree=this.value;updatePreview()"/>
        </div>
        <div class="form-group">
          <label>School / University</label>
          <input type="text" placeholder="Vishwakarma University" value="${e.school}"
            oninput="educations.find(x=>x.id===${e.id}).school=this.value;updatePreview()"/>
        </div>
        <div class="form-group">
          <label>Year</label>
          <input type="text" placeholder="2022 – 2026" value="${e.year}"
            oninput="educations.find(x=>x.id===${e.id}).year=this.value;updatePreview()"/>
        </div>
        <div class="form-group">
          <label>Grade / CGPA</label>
          <input type="text" placeholder="8.5 CGPA" value="${e.grade}"
            oninput="educations.find(x=>x.id===${e.id}).grade=this.value;updatePreview()"/>
        </div>
      </div>
      <div class="form-group" style="margin-top:8px">
        <label>Description (optional)</label>
        <textarea rows="2" placeholder="Relevant courses, achievements..."
          oninput="educations.find(x=>x.id===${e.id}).desc=this.value;updatePreview()">${e.desc}</textarea>
      </div>
    </div>
  `).join('');
}

// ===== EXPERIENCE =====
let experiences = [];
function addExperience() {
  const id = Date.now();
  experiences.push({ id, title: '', company: '', duration: '', location: '', desc: '' });
  renderExperienceForms();
  updatePreview();
}
function removeExperience(id) {
  experiences = experiences.filter(e => e.id !== id);
  renderExperienceForms();
  updatePreview();
}
function renderExperienceForms() {
  const container = document.getElementById('experienceList');
  container.innerHTML = experiences.map(e => `
    <div class="dynamic-item" id="exp-${e.id}">
      <button class="remove-btn" onclick="removeExperience(${e.id})"><i class="fa fa-times"></i></button>
      <div class="dynamic-item-grid">
        <div class="form-group">
          <label>Job Title</label>
          <input type="text" placeholder="Software Engineer Intern" value="${e.title}"
            oninput="experiences.find(x=>x.id===${e.id}).title=this.value;updatePreview()"/>
        </div>
        <div class="form-group">
          <label>Company</label>
          <input type="text" placeholder="Tata Consultancy Services" value="${e.company}"
            oninput="experiences.find(x=>x.id===${e.id}).company=this.value;updatePreview()"/>
        </div>
        <div class="form-group">
          <label>Duration</label>
          <input type="text" placeholder="Jan 2025 – Jun 2025" value="${e.duration}"
            oninput="experiences.find(x=>x.id===${e.id}).duration=this.value;updatePreview()"/>
        </div>
        <div class="form-group">
          <label>Location</label>
          <input type="text" placeholder="Pune, India" value="${e.location}"
            oninput="experiences.find(x=>x.id===${e.id}).location=this.value;updatePreview()"/>
        </div>
      </div>
      <div class="form-group" style="margin-top:8px">
        <label>Description / Responsibilities</label>
        <textarea rows="3" placeholder="Describe your role, achievements, technologies used..."
          oninput="experiences.find(x=>x.id===${e.id}).desc=this.value;updatePreview()">${e.desc}</textarea>
      </div>
    </div>
  `).join('');
}

// ===== PROJECTS =====
let projects = [];
function addProject() {
  const id = Date.now();
  projects.push({ id, name: '', tech: '', link: '', desc: '' });
  renderProjectForms();
  updatePreview();
}
function removeProject(id) {
  projects = projects.filter(p => p.id !== id);
  renderProjectForms();
  updatePreview();
}
function renderProjectForms() {
  const container = document.getElementById('projectList');
  container.innerHTML = projects.map(p => `
    <div class="dynamic-item" id="proj-${p.id}">
      <button class="remove-btn" onclick="removeProject(${p.id})"><i class="fa fa-times"></i></button>
      <div class="dynamic-item-grid">
        <div class="form-group">
          <label>Project Name</label>
          <input type="text" placeholder="Smart CV Builder" value="${p.name}"
            oninput="projects.find(x=>x.id===${p.id}).name=this.value;updatePreview()"/>
        </div>
        <div class="form-group">
          <label>Technologies Used</label>
          <input type="text" placeholder="React, Node.js, MongoDB" value="${p.tech}"
            oninput="projects.find(x=>x.id===${p.id}).tech=this.value;updatePreview()"/>
        </div>
        <div class="form-group">
          <label>Live Link / GitHub</label>
          <input type="url" placeholder="github.com/project" value="${p.link}"
            oninput="projects.find(x=>x.id===${p.id}).link=this.value;updatePreview()"/>
        </div>
      </div>
      <div class="form-group" style="margin-top:8px">
        <label>Project Description</label>
        <textarea rows="2" placeholder="What this project does, your role..."
          oninput="projects.find(x=>x.id===${p.id}).desc=this.value;updatePreview()">${p.desc}</textarea>
      </div>
    </div>
  `).join('');
}

// ===== CERTIFICATIONS =====
let certs = [];
function addCert() {
  const id = Date.now();
  certs.push({ id, name: '', issuer: '', date: '' });
  renderCertForms();
  updatePreview();
}
function removeCert(id) {
  certs = certs.filter(c => c.id !== id);
  renderCertForms();
  updatePreview();
}
function renderCertForms() {
  const container = document.getElementById('certList');
  container.innerHTML = certs.map(c => `
    <div class="dynamic-item" id="cert-${c.id}">
      <button class="remove-btn" onclick="removeCert(${c.id})"><i class="fa fa-times"></i></button>
      <div class="dynamic-item-grid">
        <div class="form-group">
          <label>Certification Name</label>
          <input type="text" placeholder="AWS Solutions Architect" value="${c.name}"
            oninput="certs.find(x=>x.id===${c.id}).name=this.value;updatePreview()"/>
        </div>
        <div class="form-group">
          <label>Issuing Organization</label>
          <input type="text" placeholder="Amazon Web Services" value="${c.issuer}"
            oninput="certs.find(x=>x.id===${c.id}).issuer=this.value;updatePreview()"/>
        </div>
        <div class="form-group">
          <label>Date Issued</label>
          <input type="text" placeholder="March 2025" value="${c.date}"
            oninput="certs.find(x=>x.id===${c.id}).date=this.value;updatePreview()"/>
        </div>
      </div>
    </div>
  `).join('');
}

// ===== PHOTO HANDLER =====
function handlePhoto(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    photoDataURL = e.target.result;
    const preview = document.getElementById('photoPreview');
    const placeholder = document.getElementById('photoPlaceholder');
    preview.src = photoDataURL;
    preview.style.display = 'block';
    placeholder.style.display = 'none';
    updatePreview();
  };
  reader.readAsDataURL(file);
}

// ===== TEMPLATE SWITCHER =====
function switchTemplate(num) {
  currentTemplate = num;
  document.querySelectorAll('.tmpl-thumb').forEach(t => t.classList.remove('active'));
  document.querySelector(`[data-template="${num}"]`).classList.add('active');
  updatePreview();
}

// ===== ZOOM =====
function changeZoom(delta) {
  zoomLevel = Math.min(1.5, Math.max(0.4, zoomLevel + delta));
  document.getElementById('resumeOutput').style.transform = `scale(${zoomLevel})`;
  document.getElementById('zoomLabel').textContent = Math.round(zoomLevel * 100) + '%';
}

// ===== BUILD RESUME HTML =====
function buildResumeHTML() {
  const name     = document.getElementById('fullName').value || 'Your Name';
  const title    = document.getElementById('jobTitle').value || 'Professional Title';
  const email    = document.getElementById('email').value;
  const phone    = document.getElementById('phone').value;
  const location = document.getElementById('location').value;
  const linkedin = document.getElementById('linkedin').value;
  const github   = document.getElementById('github').value;
  const website  = document.getElementById('website').value;
  const summary  = document.getElementById('summary').value;
  const techSkills  = document.getElementById('techSkills').value;
  const softSkills  = document.getElementById('softSkills').value;
  const languages   = document.getElementById('languages').value;
  const hobbies     = document.getElementById('hobbies').value;

  const photoHTML = photoDataURL
    ? `<img class="r-photo" src="${photoDataURL}" alt="${name}"/>`
    : `<div class="r-photo-placeholder">👤</div>`;

  const contactItems = [
    email    && `<span>✉ ${email}</span>`,
    phone    && `<span>📞 ${phone}</span>`,
    location && `<span>📍 ${location}</span>`,
    linkedin && `<span>🔗 ${linkedin}</span>`,
    github   && `<span>💻 ${github}</span>`,
    website  && `<span>🌐 ${website}</span>`,
  ].filter(Boolean).join('');

  const skillTags = arr => arr.split(',').filter(s => s.trim())
    .map(s => `<span class="skill-tag">${s.trim()}</span>`).join('');

  const educHTML = educations.map(e => `
    <div class="r-item">
      <div class="r-item-title">${e.degree || 'Degree'}</div>
      <div class="r-item-sub">${e.school || 'Institution'}</div>
      <div class="r-item-date">${e.year}${e.grade ? ' · ' + e.grade : ''}</div>
      ${e.desc ? `<div class="r-item-desc">${e.desc}</div>` : ''}
    </div>
  `).join('') || '<p style="color:#aaa;font-size:0.78rem">No education added yet.</p>';

  const expHTML = experiences.map(e => `
    <div class="r-item">
      <div class="r-item-title">${e.title || 'Job Title'}</div>
      <div class="r-item-sub">${e.company || 'Company'}${e.location ? ' · ' + e.location : ''}</div>
      <div class="r-item-date">${e.duration}</div>
      ${e.desc ? `<div class="r-item-desc">${e.desc}</div>` : ''}
    </div>
  `).join('') || '<p style="color:#aaa;font-size:0.78rem">No experience added yet.</p>';

  const projHTML = projects.map(p => `
    <div class="r-item">
      <div class="r-item-title">${p.name || 'Project Name'} ${p.link ? `<a href="${p.link}" style="font-size:0.7rem;color:inherit;opacity:0.7" target="_blank">↗</a>` : ''}</div>
      ${p.tech ? `<div class="r-item-sub">${p.tech}</div>` : ''}
      ${p.desc ? `<div class="r-item-desc">${p.desc}</div>` : ''}
    </div>
  `).join('') || '<p style="color:#aaa;font-size:0.78rem">No projects added yet.</p>';

  const certHTML = certs.map(c => `
    <div class="r-item">
      <div class="r-item-title">${c.name || 'Certification'}</div>
      <div class="r-item-sub">${c.issuer}</div>
      <div class="r-item-date">${c.date}</div>
    </div>
  `).join('');

  const skillsBlock = `
    ${techSkills ? `<div class="r-section"><div class="r-section-title">Technical Skills</div><div>${skillTags(techSkills)}</div></div>` : ''}
    ${softSkills ? `<div class="r-section"><div class="r-section-title">Soft Skills</div><div>${skillTags(softSkills)}</div></div>` : ''}
    ${languages  ? `<div class="r-section"><div class="r-section-title">Languages</div><div>${skillTags(languages)}</div></div>` : ''}
    ${hobbies    ? `<div class="r-section"><div class="r-section-title">Hobbies</div><div style="font-size:0.8rem">${hobbies}</div></div>` : ''}
    ${certHTML   ? `<div class="r-section"><div class="r-section-title">Certifications</div>${certHTML}</div>` : ''}
  `;

  // Templates with sidebar layout
  const sidebarTemplates = [1, 2, 4, 5, 6, 7, 8];

  if (currentTemplate === 3) {
    // TEMPLATE 3: Special left-bar layout
    return `
      <div class="r-sidebar">
        ${photoHTML}
        <div class="r-name">${name}</div>
        <div class="r-role">${title}</div>
        <div class="r-contact">
          ${email    ? `<div>✉ ${email}</div>` : ''}
          ${phone    ? `<div>📞 ${phone}</div>` : ''}
          ${location ? `<div>📍 ${location}</div>` : ''}
          ${linkedin ? `<div>🔗 ${linkedin}</div>` : ''}
          ${github   ? `<div>💻 ${github}</div>` : ''}
        </div>
        ${skillsBlock}
      </div>
      <div class="r-main">
        <div class="r-main-name">${name}</div>
        <div class="r-main-role">${title}</div>
        ${summary ? `<div class="r-section"><div class="r-section-title">About Me</div><div class="r-summary">${summary}</div></div>` : ''}
        <div class="r-section"><div class="r-section-title">Education</div>${educHTML}</div>
        <div class="r-section"><div class="r-section-title">Experience</div>${expHTML}</div>
        <div class="r-section"><div class="r-section-title">Projects</div>${projHTML}</div>
      </div>
    `;
  }

  if (currentTemplate === 5) {
    // TEMPLATE 5: Special header layout with photo-col
    return `
      <div class="r-header">
        <div class="r-photo-col">${photoHTML}</div>
        <div class="r-info">
          <div class="r-name">${name}</div>
          <div class="r-role">${title}</div>
          <div class="r-contact">${contactItems}</div>
        </div>
      </div>
      <div class="r-body">
        <div class="r-sidebar">
          ${skillsBlock}
        </div>
        <div class="r-main">
          ${summary ? `<div class="r-section"><div class="r-section-title">Summary</div><div class="r-summary">${summary}</div></div>` : ''}
          <div class="r-section"><div class="r-section-title">Education</div>${educHTML}</div>
          <div class="r-section"><div class="r-section-title">Experience</div>${expHTML}</div>
          <div class="r-section"><div class="r-section-title">Projects</div>${projHTML}</div>
        </div>
      </div>
    `;
  }

  if (currentTemplate === 4) {
    // TEMPLATE 4: Minimal full-page
    return `
      <div class="r-header">
        ${photoHTML}
        <div>
          <div class="r-name">${name}</div>
          <div class="r-role">${title}</div>
          <div class="r-contact">${contactItems}</div>
        </div>
      </div>
      ${summary ? `<div class="r-section"><div class="r-section-title">Summary</div><div class="r-summary">${summary}</div></div>` : ''}
      <div class="r-body">
        <div>
          ${skillsBlock}
          ${certHTML ? `<div class="r-section"><div class="r-section-title">Certifications</div>${certHTML}</div>` : ''}
        </div>
        <div>
          <div class="r-section"><div class="r-section-title">Education</div>${educHTML}</div>
          <div class="r-section"><div class="r-section-title">Experience</div>${expHTML}</div>
          <div class="r-section"><div class="r-section-title">Projects</div>${projHTML}</div>
        </div>
      </div>
    `;
  }

  // DEFAULT sidebar layout (Templates 1, 2, 6, 7, 8)
  return `
    <div class="r-header">
      ${photoHTML}
      <div>
        <div class="r-name">${name}</div>
        <div class="r-role">${title}</div>
        <div class="r-contact">${contactItems}</div>
      </div>
    </div>
    <div class="r-body">
      <div class="r-sidebar">
        ${skillsBlock}
      </div>
      <div class="r-main">
        ${summary ? `<div class="r-section"><div class="r-section-title">Summary</div><div class="r-summary">${summary}</div></div>` : ''}
        <div class="r-section"><div class="r-section-title">Education</div>${educHTML}</div>
        <div class="r-section"><div class="r-section-title">Experience</div>${expHTML}</div>
        <div class="r-section"><div class="r-section-title">Projects</div>${projHTML}</div>
      </div>
    </div>
  `;
}

// ===== UPDATE LIVE PREVIEW =====
function updatePreview() {
  const output = document.getElementById('resumeOutput');
  // Remove all template classes
  for (let i = 1; i <= 8; i++) output.classList.remove(`template-${i}`);
  output.classList.add(`template-${currentTemplate}`);
  output.innerHTML = buildResumeHTML();
}

// ===== PRINT =====
function printResume() {
  const content = document.getElementById('resumeOutput').outerHTML;
  const win = window.open('', '_blank');
  win.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Resume – ${document.getElementById('fullName').value || 'My Resume'}</title>
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:wght@300;400;500;600&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet"/>
      <link rel="stylesheet" href="templates.css"/>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { background: white; }
        @page { margin: 0; size: A4; }
        @media print {
          .resume-output { width: 100%; box-shadow: none; }
        }
      </style>
    </head>
    <body>${content}</body>
    </html>
  `);
  win.document.close();
  setTimeout(() => win.print(), 500);
}

// ===== DOWNLOAD PDF (uses print dialog) =====
function downloadPDF() {
  alert('📄 In the print dialog, select "Save as PDF" as the destination to download your resume!');
  printResume();
}

// ===== INIT =====
window.onload = () => {
  addEducation();
  addExperience();
  updatePreview();
};