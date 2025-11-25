// Sample initial certificates data
const initialCertificates = [
  {
    id: 1,
    title: "TensorFlow Developer Certificate",
    issuer: "TensorFlow",
    issuerLink: "https://www.tensorflow.org/",
    description: "Credential validating expertise in machine learning and TensorFlow framework.",
    category: "AI/ML",
    pdfUrl: "certificates/courses/ai-ml/TensorFlow Developer Certificate.pdf"
  },
  {
    id: 2,
    title: "Web Development Bootcamp",
    issuer: "FreeCodeCamp",
    issuerLink: "https://www.freecodecamp.org/",
    description: "Comprehensive course covering HTML, CSS, JavaScript, and modern frameworks.",
    category: "Web Development",
    pdfUrl: "certificates/courses/Programming language/Web Development Bootcamp.pdf"
  },
  {
    id: 3,
    title: "Summer Internship Completion",
    issuer: "AICTE",
    issuerLink: "https://internship.aicte-india.org/",
    description: "Successfully completed 8-week internship program in software development.",
    category: "Internships",
    pdfUrl: "certificates/internships/Dhilip Kumar R_AICTE_Certificate (1).pdf"
  },
  {
    id: 4,
    title: "Project Management Professional",
    issuer: "PMI",
    issuerLink: "https://www.pmi.org/",
    description: "Certification in project management methodologies and best practices.",
    category: "Others",
    pdfUrl: "certificates/others/certificate.pdf"
  }
];

// DOM Elements
const themeToggle = document.getElementById('theme-toggle');
const certificateForm = document.getElementById('certificate-form');
const certificatesContainer = document.getElementById('certificates-container');
const filterButtons = document.querySelectorAll('.filter-btn');

// State
let certificates = [];
let currentFilter = 'all';

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
  loadCertificates();
  renderCertificates();
  setupEventListeners();
});

// Load certificates from localStorage or use initial data
function loadCertificates() {
  const storedCertificates = localStorage.getItem('certificates');
  if (storedCertificates) {
    certificates = JSON.parse(storedCertificates);
  } else {
    certificates = [...initialCertificates];
    saveCertificates();
  }
}

// Save certificates to localStorage
function saveCertificates() {
  localStorage.setItem('certificates', JSON.stringify(certificates));
}

// Setup event listeners
function setupEventListeners() {
  // Theme toggle
  themeToggle.addEventListener('click', toggleTheme);
  
  // Form submission
  certificateForm.addEventListener('submit', handleFormSubmit);
  
  // Filter buttons
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Update active button
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      
      // Set current filter and re-render
      currentFilter = button.dataset.category;
      renderCertificates();
    });
  });
}

// Toggle dark/light theme
function toggleTheme() {
  document.body.classList.toggle('dark-mode');
  const icon = themeToggle.querySelector('i');
  
  if (document.body.classList.contains('dark-mode')) {
    icon.classList.remove('fa-moon');
    icon.classList.add('fa-sun');
  } else {
    icon.classList.remove('fa-sun');
    icon.classList.add('fa-moon');
  }
  
  // Save theme preference
  localStorage.setItem('theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
}

// Handle form submission
function handleFormSubmit(e) {
  e.preventDefault();
  
  // Get form values
  const title = document.getElementById('title').value;
  const issuer = document.getElementById('issuer').value;
  const issuerLink = document.getElementById('issuer-link').value;
  const description = document.getElementById('description').value;
  const category = document.getElementById('category').value;
  const pdfFile = document.getElementById('pdf-file').files[0];
  
  // Validate file type
  if (pdfFile && pdfFile.type !== 'application/pdf') {
    alert('Please upload a PDF file.');
    return;
  }
  
  // Create new certificate object
  const newCertificate = {
    id: Date.now(), // Unique ID
    title,
    issuer,
    issuerLink: issuerLink || '#',
    description,
    category,
    pdfUrl: '' // Will be set after file handling
  };
  
  // For simplicity in this demo, we'll store the file as a blob URL
  // In a real application, you would upload to a server
  if (pdfFile) {
    const reader = new FileReader();
    reader.onload = function(e) {
      // Store the PDF data as base64 in localStorage (limited size)
      const pdfData = e.target.result;
      localStorage.setItem(`pdf_${newCertificate.id}`, pdfData);
      newCertificate.pdfUrl = `#${newCertificate.id}`; // Placeholder
      
      // Add to certificates array and save
      certificates.push(newCertificate);
      saveCertificates();
      
      // Reset form
      certificateForm.reset();
      
      // Re-render certificates
      renderCertificates();
      
      alert('Certificate saved successfully!');
    };
    reader.readAsDataURL(pdfFile);
  } else {
    certificates.push(newCertificate);
    saveCertificates();
    
    // Reset form
    certificateForm.reset();
    
    // Re-render certificates
    renderCertificates();
    
    alert('Certificate saved successfully!');
  }
}

// Render certificates based on current filter
function renderCertificates() {
  // Filter certificates
  const filteredCertificates = currentFilter === 'all' 
    ? certificates 
    : certificates.filter(cert => cert.category === currentFilter);
  
  // Clear container
  certificatesContainer.innerHTML = '';
  
  // Render certificates
  if (filteredCertificates.length === 0) {
    certificatesContainer.innerHTML = '<p class="no-certificates">No certificates found. Upload a new certificate to get started!</p>';
    return;
  }
  
  filteredCertificates.forEach(certificate => {
    const card = createCertificateCard(certificate);
    certificatesContainer.appendChild(card);
  });
}

// Create certificate card element
function createCertificateCard(certificate) {
  const card = document.createElement('div');
  card.className = 'certificate-card';
  
  // Check if we have a stored PDF for this certificate
  const hasStoredPdf = localStorage.getItem(`pdf_${certificate.id}`);
  const pdfUrl = hasStoredPdf ? `data:application/pdf;base64,${localStorage.getItem(`pdf_${certificate.id}`).split(',')[1]}` : certificate.pdfUrl;
  
  card.innerHTML = `
    <div class="certificate-image">
      <i class="fas fa-file-pdf"></i>
    </div>
    <div class="certificate-content">
      <h3 class="certificate-title">${certificate.title}</h3>
      <p class="certificate-issuer">
        Issued by: <a href="${certificate.issuerLink}" target="_blank">${certificate.issuer}</a>
      </p>
      <p class="certificate-description">${certificate.description}</p>
      <div class="certificate-actions">
        <a href="${pdfUrl}" target="_blank" class="btn-secondary">
          <i class="fas fa-eye"></i> View
        </a>
        <a href="${pdfUrl}" download="${certificate.title}.pdf" class="btn-secondary">
          <i class="fas fa-download"></i> Download
        </a>
      </div>
    </div>
  `;
  
  return card;
}

// Check for saved theme preference
window.addEventListener('load', () => {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    const icon = themeToggle.querySelector('i');
    icon.classList.remove('fa-moon');
    icon.classList.add('fa-sun');
  }
});