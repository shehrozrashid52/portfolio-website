const projectsData = {
  1: {
    title: 'Cafe Web App',
    category: 'Web Development',
    tech: 'Django, HTML, CSS, JavaScript',
    year: '2024',
    image: 'images/Web Dev images/cafe.png',
    repo: 'https://github.com/shehrozrashid52/cafe_webapp/tree/main',
    description: 'Dynamic cafe website with menu filtering, gallery modal, contact form, and admin panel for content management',
    features: [
      'Interactive menu with category filtering',
      'Image gallery with modal view',
      'Contact form with validation',
      'Admin panel for content management',
      'Responsive design for all devices'
    ],
    technologies: ['Django', 'HTML5', 'CSS3', 'JavaScript', 'SQLite']
  },
  2: {
    title: 'MysticAura',
    category: 'Web Development',
    tech: 'HTML, CSS, JavaScript',
    year: '2024',
    image: 'images/Web Dev images/mystic_aura.png',
    link: 'https://mysticaura.netlify.app',
    repo: 'https://github.com/shehrozrashid52/Mystic-Aura-Website',
    description: 'Modern e-commerce website for spiritual and mystical products',
    features: [
      'Product catalog with filtering',
      'Shopping cart functionality',
      'Responsive design',
      'Smooth animations and transitions',
      'Contact and about sections'
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design']
  },
  3: {
    title: 'Portfolio Website',
    category: 'Web Development',
    tech: 'React, TypeScript, Tailwind CSS, Framer Motion',
    year: '2024',
    image: 'images/Web Dev images/portfolio.png',
    description: 'Modern portfolio showcasing web development, data analysis, AI projects, and design work with smooth animations',
    features: [
      'Smooth scroll animations',
      'Project categorization',
      'Responsive grid layout',
      'Dark theme design',
      'Interactive components'
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion']
  },
  10: {
    title: 'Image Generation Tool',
    category: 'AI Projects',
    tech: 'Python, Streamlit, AI/ML',
    year: '2024',
    image: 'images/AI Projects/Image generated image.png',
    link: 'https://free-image-generation-tool.streamlit.app/',
    repo: 'https://github.com/shehrozrashid52/Image-Generation-tool',
    description: 'AI image generation app with Streamlit using multiple free AI services and automatic fallback system',
    features: [
      'Multiple AI service integration',
      'Automatic fallback system',
      'User-friendly interface',
      'Real-time image generation',
      'Free to use'
    ],
    technologies: ['Python', 'Streamlit', 'AI APIs', 'Image Processing']
  },
  11: {
    title: 'AstroBot - Astronomy Chatbot',
    category: 'AI Projects',
    tech: 'Python, Gradio, Groq API, LLaMA 3',
    year: '2024',
    image: 'images/AI Projects/Chatbot.png',
    link: 'https://huggingface.co/spaces/shehrozrashid52/Chatbot',
    repo: 'https://huggingface.co/spaces/shehrozrashid52/Chatbot/tree/main',
    description: 'AI-powered astronomy assistant using Groq API and Meta LLaMA 3 for answering space-related questions',
    features: [
      'Natural language processing',
      'Astronomy knowledge base',
      'Real-time responses',
      'User-friendly chat interface',
      'Powered by LLaMA 3'
    ],
    technologies: ['Python', 'Gradio', 'Groq API', 'LLaMA 3', 'NLP']
  },
  12: {
    title: 'Weather Forecast Dashboard',
    category: 'AI Projects',
    tech: 'Python, Gradio, Open-Meteo API',
    year: '2024',
    image: 'images/AI Projects/weather_app.png',
    link: 'https://huggingface.co/spaces/shehrozrashid52/Weather_Forecast',
    repo: 'https://huggingface.co/spaces/shehrozrashid52/Weather_Forecast/tree/main',
    description: 'Modern weather app with real-time data and 7-day forecasts using Open-Meteo API',
    features: [
      'Real-time weather data',
      '7-day forecast',
      'Location search',
      'Interactive dashboard',
      'Weather visualizations'
    ],
    technologies: ['Python', 'Gradio', 'Open-Meteo API', 'Data Visualization']
  },
  6: {
    title: 'Python Data Analysis',
    category: 'Data Analysis',
    tech: 'Python, NumPy, Pandas, Matplotlib',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800',
    repo: 'https://github.com/shehrozrashid52/Data-Analysis',
    description: 'Data manipulation, cleaning, and statistical analysis using Python libraries for extracting insights from datasets',
    features: [
      'Data cleaning and preprocessing',
      'Statistical analysis',
      'Data visualization',
      'Exploratory data analysis',
      'Insight generation'
    ],
    technologies: ['Python', 'NumPy', 'Pandas', 'Matplotlib', 'Seaborn']
  }
};

const urlParams = new URLSearchParams(window.location.search);
const projectId = urlParams.get('id');
const project = projectsData[projectId];

if (project) {
  document.getElementById('page-title').textContent = `${project.title} - Sheroz Rashid`;
  document.getElementById('project-title').textContent = project.title;
  
  const backLink = document.getElementById('back-link');
  const categorySlug = project.category.toLowerCase().replace(/ /g, '-');
  backLink.href = `category.html?id=${categorySlug}`;
  document.getElementById('back-text').textContent = `Back to ${project.category}`;
  
  const metaHTML = `
    <div class="meta-item">
      <span class="meta-label">Category</span>
      <span class="meta-value">${project.category}</span>
    </div>
    <div class="meta-item">
      <span class="meta-label">Tools Used</span>
      <span class="meta-value">${project.tech}</span>
    </div>
    <div class="meta-item">
      <span class="meta-label">Year</span>
      <span class="meta-value">${project.year}</span>
    </div>
  `;
  document.getElementById('project-meta').innerHTML = metaHTML;
  
  let actionsHTML = '';
  if (project.link) {
    actionsHTML += `<a href="${project.link}" target="_blank" class="btn-view">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
      View Live
    </a>`;
  }
  if (project.repo) {
    actionsHTML += `<a href="${project.repo}" target="_blank" class="btn-link">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
      View Code
    </a>`;
  }
  document.getElementById('project-actions').innerHTML = actionsHTML;
  
  document.getElementById('project-image-container').innerHTML = `<img src="${project.image}" alt="${project.title}">`;
  
  const featuresHTML = project.features.map(f => `<li>${f}</li>`).join('');
  const techTagsHTML = project.technologies.map(t => `<span class="tech-tag">${t}</span>`).join('');
  
  const contentHTML = `
    <div class="content-section">
      <h2>Project Overview</h2>
      <p>${project.description}</p>
    </div>
    
    <div class="content-section">
      <h2>Key Features</h2>
      <ul>${featuresHTML}</ul>
    </div>
    
    <div class="content-section">
      <h2>Technologies Used</h2>
      <div class="tech-tags">${techTagsHTML}</div>
    </div>
  `;
  document.getElementById('project-content').innerHTML = contentHTML;
}
