// Counter for unique IDs
let experienceCount = 0;
let educationCount = 0;

// Initialize with one experience and education field
window.onload = function() {
    addExperience();
    addEducation();
};

// Add Experience Section
function addExperience() {
    experienceCount++;
    const container = document.getElementById('experienceContainer');
    const div = document.createElement('div');
    div.className = 'experience-item';
    div.id = `exp-${experienceCount}`;
    div.innerHTML = `
        <button type="button" class="remove-btn" onclick="removeElement('exp-${experienceCount}')">Remove</button>
        <input type="text" placeholder="Job Title" id="jobTitle-${experienceCount}" />
        <input type="text" placeholder="Company Name" id="company-${experienceCount}" />
        <input type="text" placeholder="Duration (e.g., Jan 2020 - Present)" id="duration-${experienceCount}" />
        <textarea rows="3" placeholder="Description of responsibilities..." id="jobDesc-${experienceCount}"></textarea>
    `;
    container.appendChild(div);
}

// Add Education Section
function addEducation() {
    educationCount++;
    const container = document.getElementById('educationContainer');
    const div = document.createElement('div');
    div.className = 'education-item';
    div.id = `edu-${educationCount}`;
    div.innerHTML = `
        <button type="button" class="remove-btn" onclick="removeElement('edu-${educationCount}')">Remove</button>
        <input type="text" placeholder="Degree (e.g., Bachelor of Science)" id="degree-${educationCount}" />
        <input type="text" placeholder="Institution Name" id="institution-${educationCount}" />
        <input type="text" placeholder="Year (e.g., 2018 - 2022)" id="eduYear-${educationCount}" />
    `;
    container.appendChild(div);
}

// Remove Element
function removeElement(id) {
    const element = document.getElementById(id);
    if (element) {
        element.remove();
    }
}

// Generate Resume
function generateResume() {
    const preview = document.getElementById('resumePreview');
    
    // Get personal details
    const fullName = document.getElementById('fullName').value || 'Your Name';
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const location = document.getElementById('location').value;
    const linkedin = document.getElementById('linkedin').value;
    const summary = document.getElementById('summary').value;
    
    // Build contact info
    let contactInfo = [];
    if (email) contactInfo.push(email);
    if (phone) contactInfo.push(phone);
    if (location) contactInfo.push(location);
    if (linkedin) contactInfo.push(`<a href="${linkedin}" target="_blank">LinkedIn</a>`);
    
    // Start building resume HTML
    let resumeHTML = `
        <div class="resume-header">
            <h1>${fullName}</h1>
            <div class="resume-contact">
                ${contactInfo.join(' <span>•</span> ')}
            </div>
        </div>
    `;
    
    // Add summary
    if (summary) {
        resumeHTML += `
            <div class="resume-section">
                <h2>Professional Summary</h2>
                <p>${summary}</p>
            </div>
        `;
    }
    
    // Add experience
    const experiences = getExperiences();
    if (experiences.length > 0) {
        resumeHTML += '<div class="resume-section"><h2>Experience</h2>';
        experiences.forEach(exp => {
            resumeHTML += `
                <div class="resume-item">
                    <h3>${exp.title}</h3>
                    <div class="company">${exp.company}</div>
                    <div class="date">${exp.duration}</div>
                    <p>${exp.description}</p>
                </div>
            `;
        });
        resumeHTML += '</div>';
    }
    
    // Add education
    const education = getEducation();
    if (education.length > 0) {
        resumeHTML += '<div class="resume-section"><h2>Education</h2>';
        education.forEach(edu => {
            resumeHTML += `
                <div class="resume-item">
                    <h3>${edu.degree}</h3>
                    <div class="company">${edu.institution}</div>
                    <div class="date">${edu.year}</div>
                </div>
            `;
        });
        resumeHTML += '</div>';
    }
    
    // Add skills
    const skillsInput = document.getElementById('skills').value;
    if (skillsInput) {
        const skills = skillsInput.split(',').map(s => s.trim()).filter(s => s);
        if (skills.length > 0) {
            resumeHTML += '<div class="resume-section"><h2>Skills</h2><div class="skills-list">';
            skills.forEach(skill => {
                resumeHTML += `<span class="skill-tag">${skill}</span>`;
            });
            resumeHTML += '</div></div>';
        }
    }
    
    preview.innerHTML = resumeHTML;
}

// Get all experiences
function getExperiences() {
    const experiences = [];
    for (let i = 1; i <= experienceCount; i++) {
        const titleEl = document.getElementById(`jobTitle-${i}`);
        const companyEl = document.getElementById(`company-${i}`);
        const durationEl = document.getElementById(`duration-${i}`);
        const descEl = document.getElementById(`jobDesc-${i}`);
        
        if (titleEl && (titleEl.value || companyEl.value)) {
            experiences.push({
                title: titleEl.value || 'Position',
                company: companyEl.value || 'Company',
                duration: durationEl.value || '',
                description: descEl.value || ''
            });
        }
    }
    return experiences;
}

// Get all education
function getEducation() {
    const education = [];
    for (let i = 1; i <= educationCount; i++) {
        const degreeEl = document.getElementById(`degree-${i}`);
        const institutionEl = document.getElementById(`institution-${i}`);
        const yearEl = document.getElementById(`eduYear-${i}`);
        
        if (degreeEl && (degreeEl.value || institutionEl.value)) {
            education.push({
                degree: degreeEl.value || 'Degree',
                institution: institutionEl.value || 'Institution',
                year: yearEl.value || ''
            });
        }
    }
    return education;
}

// Download as PDF (using browser print)
function downloadPDF() {
    const preview = document.getElementById('resumePreview');
    if (preview.innerHTML.includes('preview-placeholder')) {
        alert('Please generate your resume first!');
        return;
    }
    window.print();
}

// Clear form
function clearForm() {
    if (confirm('Are you sure you want to clear all data?')) {
        document.getElementById('fullName').value = '';
        document.getElementById('email').value = '';
        document.getElementById('phone').value = '';
        document.getElementById('location').value = '';
        document.getElementById('linkedin').value = '';
        document.getElementById('summary').value = '';
        document.getElementById('skills').value = '';
        
        document.getElementById('experienceContainer').innerHTML = '';
        document.getElementById('educationContainer').innerHTML = '';
        
        experienceCount = 0;
        educationCount = 0;
        
        addExperience();
        addEducation();
        
        document.getElementById('resumePreview').innerHTML = `
            <div class="preview-placeholder">
                <p>👈 Fill in your details and click "Generate Resume" to see the preview</p>
            </div>
        `;
    }
}