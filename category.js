const projectsData = {
  'web-dev': {
    title: 'Web Development',
    description: 'Full-stack applications, responsive websites, and interactive user interfaces.',
    projects: [
      { id: 1, title: 'Cafe Web App', description: 'Dynamic cafe website with menu filtering, gallery modal, contact form, and admin panel for content management', tech: 'Django, HTML, CSS, JavaScript', image: 'images/Web Dev images/cafe.png', repo: 'https://github.com/shehrozrashid52/cafe_webapp/tree/main' },
      { id: 2, title: 'MysticAura', description: 'Modern e-commerce website for spiritual and mystical products', tech: 'HTML, CSS, JavaScript', image: 'images/Web Dev images/mystic_aura.png', link: 'https://mysticaura.netlify.app', repo: 'https://github.com/shehrozrashid52/Mystic-Aura-Website' },
      { id: 3, title: 'Portfolio Website', description: 'Modern portfolio showcasing web development, data analysis, AI projects, and design work with smooth animations', tech: 'React, TypeScript, Tailwind CSS, Framer Motion', image: 'images/Web Dev images/portfolio.png', link: '#', repo: '#' }
    ]
  },
  'data-analysis': {
    title: 'Data Analysis',
    description: 'Data visualization, statistical modeling, and actionable business insights.',
    projects: [
      { id: 5, title: 'Sales Analytics Dashboard', description: 'Interactive Excel dashboard with KPIs, pivot tables, slicers, and dynamic charts transforming raw data into actionable insights', tech: 'Excel, Pivot Tables, Charts, Slicers', image: 'images/Data Analysis/Sales Analytics Dashoboard.png', detailPage: 'sales-analytics-dashboard.html' },
      { id: 6, title: 'Python Data Analysis', description: 'Data manipulation, cleaning, and statistical analysis using Python libraries for extracting insights from datasets', tech: 'Python, NumPy, Pandas, Matplotlib', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800' }
    ]
  },
  'ai-projects': {
    title: 'AI Projects',
    description: 'Machine learning models, predictive analytics, and AI integrations.',
    projects: [
      { id: 10, title: 'Image Generation Tool', description: 'AI image generation app with Streamlit using multiple free AI services and automatic fallback system', tech: 'Python, Streamlit, AI/ML', image: 'images/AI Projects/Image generated image.png', link: 'https://free-image-generation-tool.streamlit.app/', repo: 'https://github.com/shehrozrashid52/Image-Generation-tool' },
      { id: 11, title: 'AstroBot - Astronomy Chatbot', description: 'AI-powered astronomy assistant using Groq API and Meta LLaMA 3 for answering space-related questions', tech: 'Python, Gradio, Groq API, LLaMA 3', image: 'images/AI Projects/Chatbot.png', link: 'https://huggingface.co/spaces/shehrozrashid52/Chatbot', repo: 'https://huggingface.co/spaces/shehrozrashid52/Chatbot/tree/main' },
      { id: 12, title: 'Weather Forecast Dashboard', description: 'Modern weather app with real-time data and 7-day forecasts using Open-Meteo API', tech: 'Python, Gradio, Open-Meteo API', image: 'images/AI Projects/weather_app.png', link: 'https://huggingface.co/spaces/shehrozrashid52/Weather_Forecast', repo: 'https://huggingface.co/spaces/shehrozrashid52/Weather_Forecast/tree/main' }
    ]
  }
};

const urlParams = new URLSearchParams(window.location.search);
const categoryId = urlParams.get('id');
const category = projectsData[categoryId];

if (category) {
  document.getElementById('category-title').textContent = category.title;
  document.getElementById('category-description').textContent = category.description;
  
  const container = document.getElementById('projects-container');
  category.projects.forEach(project => {
    const card = document.createElement('a');
    card.href = project.detailPage || `project.html?id=${project.id}`;
    card.className = 'project-card';
    card.innerHTML = `
      <div class="project-image">
        <div class="image-gradient"></div>
        <img src="${project.image}" alt="${project.title}">
      </div>
      <div class="project-content">
        <div class="project-header">
          <h3>${project.title}</h3>
          <div class="arrow-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          </div>
        </div>
        <p>${project.description}</p>
        <span class="project-count">${project.tech}</span>
      </div>
    `;
    container.appendChild(card);
  });
}

document.getElementById('year').textContent = new Date().getFullYear();
