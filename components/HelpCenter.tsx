import React, { useState, useEffect } from 'react';
import { HelpSidebar } from './HelpSidebar';
import { HelpMainContent } from './HelpMainContent';
import { HelpArticleList } from './HelpArticleList';
import { HelpArticle } from './HelpArticle';
import { faqData, faqCategories, FAQItem, FAQCategory } from '../data/faqData';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import { cn } from './ui/utils';

type ViewState = 'home' | 'category' | 'article';

export function HelpCenter() {
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<FAQItem | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [filteredArticles, setFilteredArticles] = useState<FAQItem[]>([]);

  useEffect(() => {
    if (selectedCategory) {
      const categoryArticles = faqData.filter(article => article.category === selectedCategory);
      if (searchQuery) {
        const filtered = categoryArticles.filter(article =>
          article.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
          article.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
          article.keywords.some(keyword => keyword.toLowerCase().includes(searchQuery.toLowerCase()))
        );
        setFilteredArticles(filtered);
      } else {
        setFilteredArticles(categoryArticles);
      }
    } else if (searchQuery) {
      const filtered = faqData.filter(article =>
        article.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.keywords.some(keyword => keyword.toLowerCase().includes(searchQuery.toLowerCase()))
      );
      setFilteredArticles(filtered);
    } else {
      setFilteredArticles([]);
    }
  }, [selectedCategory, searchQuery]);

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setCurrentView('category');
    setSelectedArticle(null);
    setSearchQuery('');
    setIsSidebarOpen(false);
  };

  const handleTopicClick = (topicId: string) => {
    setSelectedCategory(topicId);
    setCurrentView('category');
    setSelectedArticle(null);
  };

  const handleArticleClick = (article: FAQItem) => {
    setSelectedArticle(article);
    setCurrentView('article');
  };

  const handleBack = () => {
    if (currentView === 'article') {
      setCurrentView('category');
      setSelectedArticle(null);
    } else if (currentView === 'category') {
      setCurrentView('home');
      setSelectedCategory(null);
      setSearchQuery('');
    }
  };

  const handleHome = () => {
    setCurrentView('home');
    setSelectedCategory(null);
    setSelectedArticle(null);
    setSearchQuery('');
  };

  const getCurrentCategory = (): FAQCategory | null => {
    return selectedCategory ? faqCategories.find(cat => cat.id === selectedCategory) || null : null;
  };

  return (
    <div className="h-screen flex bg-white">
      {/* Mobile sidebar overlay */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fixed inset-0 bg-black/20" onClick={() => setIsSidebarOpen(false)} />
          <div className="fixed left-0 top-0 h-full">
            <HelpSidebar
              categories={faqCategories}
              selectedCategory={selectedCategory}
              onSelectCategory={handleCategorySelect}
              className="relative"
            />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsSidebarOpen(false)}
              className="absolute top-4 right-4"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <div className="hidden lg:block">
        <HelpSidebar
          categories={faqCategories}
          selectedCategory={selectedCategory}
          onSelectCategory={handleCategorySelect}
        />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile header */}
        <div className="lg:hidden bg-blue-600 text-white p-4 flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 h-auto text-white hover:bg-white/10"
          >
            <Menu className="w-5 h-5" />
          </Button>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
              <span className="text-white text-lg">🎓</span>
            </div>
            <div>
              <h1 className="font-medium text-white text-sm leading-tight">OBAFEMI AWOLOWO UNIVERSITY</h1>
              <p className="text-xs text-blue-100">ENQUIRY</p>
            </div>
          </div>
        </div>

        {/* Content area */}
        <div className="flex-1 overflow-hidden">
          {currentView === 'home' && (
            <HelpMainContent
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onTopicClick={handleTopicClick}
            />
          )}

          {currentView === 'category' && getCurrentCategory() && (
            <HelpArticleList
              category={getCurrentCategory()!}
              articles={filteredArticles}
              onArticleClick={handleArticleClick}
            />
          )}

          {currentView === 'article' && selectedArticle && (
            <HelpArticle
              article={selectedArticle}
              onBack={handleBack}
            />
          )}
        </div>
      </div>
    </div>
  );
}