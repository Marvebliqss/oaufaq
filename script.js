// Application state
let currentView = 'home';
let selectedCategory = null;
let selectedArticle = null;
let searchQuery = '';
let filteredArticles = [];
let expandedCategories = new Set();

// DOM elements
const elements = {
    // Views
    homeView: document.getElementById('home-view'),
    categoryView: document.getElementById('category-view'),
    articleView: document.getElementById('article-view'),
    
    // Sidebar
    sidebarOverlay: document.getElementById('sidebar-overlay'),
    openSidebarBtn: document.getElementById('open-sidebar'),
    closeSidebarBtn: document.getElementById('close-sidebar'),
    desktopNav: document.getElementById('desktop-nav'),
    mobileNav: document.getElementById('mobile-nav'),
    
    // Search
    searchInput: document.getElementById('search-input'),
    
    // Popular topics
    popularTopicsGrid: document.getElementById('popular-topics-grid'),
    
    // Category view
    categoryIcon: document.getElementById('category-icon'),
    categoryTitle: document.getElementById('category-title'),
    categoryDescription: document.getElementById('category-description'),
    popularArticles: document.getElementById('popular-articles'),
    popularArticlesList: document.getElementById('popular-articles-list'),
    allArticles: document.getElementById('all-articles'),
    allArticlesList: document.getElementById('all-articles-list'),
    articlesSectionTitle: document.getElementById('articles-section-title'),
    noArticles: document.getElementById('no-articles'),
    
    // Article view
    backBtn: document.getElementById('back-btn'),
    articleTitle: document.getElementById('article-title'),
    articleAnswer: document.getElementById('article-answer')
};

// Initialize the application
function init() {
    setupEventListeners();
    renderSidebar();
    renderPopularTopics();
    showView('home');
}

// Event listeners
function setupEventListeners() {
    // Sidebar controls
    elements.openSidebarBtn.addEventListener('click', openSidebar);
    elements.closeSidebarBtn.addEventListener('click', closeSidebar);
    elements.sidebarOverlay.addEventListener('click', (e) => {
        if (e.target === elements.sidebarOverlay) {
            closeSidebar();
        }
    });
    
    // Search
    elements.searchInput.addEventListener('input', handleSearch);
    
    // Back button
    elements.backBtn.addEventListener('click', handleBack);
    
    // Escape key to close sidebar
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeSidebar();
        }
    });
}

// Sidebar functions
function openSidebar() {
    elements.sidebarOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeSidebar() {
    elements.sidebarOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

function renderSidebar() {
    const sidebarHTML = faqCategories.map(category => {
        const isExpanded = expandedCategories.has(category.id);
        const isSelected = selectedCategory === category.id;
        
        return `
            <div class="nav-category">
                <button class="category-btn ${isSelected ? 'active' : ''}" 
                        onclick="handleCategoryClick('${category.id}')">
                    <span class="category-icon">${category.icon}</span>
                    <div class="category-info">
                        <div class="category-name">${category.name}</div>
                        <div class="category-desc">${category.description}</div>
                    </div>
                    ${category.subcategories ? 
                        `<span class="category-toggle">
                            <i class="fas fa-chevron-${isExpanded ? 'down' : 'right'}"></i>
                        </span>` : ''}
                </button>
                ${category.subcategories ? `
                    <div class="subcategories ${isExpanded ? 'expanded' : ''}">
                        ${category.subcategories.map(sub => `
                            <button class="subcategory-btn" onclick="handleSubcategoryClick('${category.id}', '${sub.id}')">
                                ${sub.name}
                            </button>
                        `).join('')}
                    </div>
                ` : ''}
            </div>
        `;
    }).join('');
    
    elements.desktopNav.innerHTML = sidebarHTML;
    elements.mobileNav.innerHTML = sidebarHTML;
}

function handleCategoryClick(categoryId) {
    if (expandedCategories.has(categoryId)) {
        expandedCategories.delete(categoryId);
    } else {
        expandedCategories.add(categoryId);
    }
    
    selectedCategory = categoryId;
    currentView = 'category';
    searchQuery = '';
    elements.searchInput.value = '';
    
    renderSidebar();
    updateFilteredArticles();
    renderCategoryView();
    showView('category');
    closeSidebar();
}

function handleSubcategoryClick(categoryId, subcategoryId) {
    // For now, just handle like category click
    handleCategoryClick(categoryId);
}

// Popular topics
function renderPopularTopics() {
    const topicsHTML = popularTopics.map(topic => `
        <div class="topic-card" onclick="handleTopicClick('${topic.id}')">
            <div class="topic-card-icon">${topic.icon}</div>
            <h3>${topic.title}</h3>
            <p>${topic.description}</p>
        </div>
    `).join('');
    
    elements.popularTopicsGrid.innerHTML = topicsHTML;
}

function handleTopicClick(topicId) {
    selectedCategory = topicId;
    currentView = 'category';
    selectedArticle = null;
    
    renderSidebar();
    updateFilteredArticles();
    renderCategoryView();
    showView('category');
}

// Search functionality
function handleSearch(e) {
    searchQuery = e.target.value;
    updateFilteredArticles();
    
    if (currentView === 'category') {
        renderCategoryView();
    }
}

function updateFilteredArticles() {
    if (selectedCategory) {
        const categoryArticles = faqData.filter(article => article.category === selectedCategory);
        if (searchQuery) {
            filteredArticles = categoryArticles.filter(article =>
                article.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                article.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
                article.keywords.some(keyword => keyword.toLowerCase().includes(searchQuery.toLowerCase()))
            );
        } else {
            filteredArticles = categoryArticles;
        }
    } else if (searchQuery) {
        filteredArticles = faqData.filter(article =>
            article.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
            article.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
            article.keywords.some(keyword => keyword.toLowerCase().includes(searchQuery.toLowerCase()))
        );
    } else {
        filteredArticles = [];
    }
}

// Category view
function renderCategoryView() {
    const category = faqCategories.find(cat => cat.id === selectedCategory);
    if (!category) return;
    
    // Update category header
    elements.categoryIcon.textContent = category.icon;
    elements.categoryTitle.textContent = category.name;
    elements.categoryDescription.textContent = category.description;
    
    // Separate popular and regular articles
    const popularArticles = filteredArticles.filter(article => article.isPopular);
    const otherArticles = filteredArticles.filter(article => !article.isPopular);
    
    // Render popular articles
    if (popularArticles.length > 0) {
        elements.popularArticles.style.display = 'block';
        elements.popularArticlesList.innerHTML = popularArticles.map(article => `
            <div class="article-item" onclick="handleArticleClick('${article.id}')">
                <div class="article-item-content">
                    <div class="article-dot"></div>
                    <span class="article-question">${article.question}</span>
                </div>
                <i class="fas fa-arrow-right article-arrow"></i>
            </div>
        `).join('');
    } else {
        elements.popularArticles.style.display = 'none';
    }
    
    // Render other articles
    if (otherArticles.length > 0) {
        elements.allArticles.style.display = 'block';
        elements.articlesSectionTitle.textContent = popularArticles.length > 0 ? 'All Articles' : 'Articles';
        elements.allArticlesList.innerHTML = otherArticles.map(article => `
            <div class="article-item" onclick="handleArticleClick('${article.id}')">
                <div class="article-item-content">
                    <div class="article-dot gray"></div>
                    <span class="article-question">${article.question}</span>
                </div>
                <i class="fas fa-arrow-right article-arrow"></i>
            </div>
        `).join('');
    } else if (popularArticles.length === 0) {
        elements.allArticles.style.display = 'none';
    }
    
    // Show no articles message if needed
    if (filteredArticles.length === 0) {
        elements.noArticles.style.display = 'block';
        elements.popularArticles.style.display = 'none';
        elements.allArticles.style.display = 'none';
    } else {
        elements.noArticles.style.display = 'none';
    }
}

// Article view
function handleArticleClick(articleId) {
    const article = faqData.find(a => a.id === articleId);
    if (!article) return;
    
    selectedArticle = article;
    currentView = 'article';
    
    renderArticleView();
    showView('article');
}

function renderArticleView() {
    if (!selectedArticle) return;
    
    elements.articleTitle.textContent = selectedArticle.question;
    elements.articleAnswer.textContent = selectedArticle.answer;
}

// Navigation
function handleBack() {
    if (currentView === 'article') {
        currentView = 'category';
        selectedArticle = null;
        showView('category');
    } else if (currentView === 'category') {
        currentView = 'home';
        selectedCategory = null;
        searchQuery = '';
        elements.searchInput.value = '';
        expandedCategories.clear();
        renderSidebar();
        showView('home');
    }
}

function showView(viewName) {
    // Hide all views
    document.querySelectorAll('.view').forEach(view => {
        view.classList.remove('active');
    });
    
    // Show target view
    const targetView = document.getElementById(`${viewName}-view`);
    if (targetView) {
        targetView.classList.add('active');
    }
    
    currentView = viewName;
}

// Start the application
document.addEventListener('DOMContentLoaded', init);