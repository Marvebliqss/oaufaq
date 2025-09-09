import React from 'react';
import { FAQItem, FAQCategory } from '../data/faqData';
import { ArrowRight, Star } from 'lucide-react';

interface HelpArticleListProps {
  category: FAQCategory;
  articles: FAQItem[];
  onArticleClick: (article: FAQItem) => void;
}

export function HelpArticleList({ category, articles, onArticleClick }: HelpArticleListProps) {
  // Group articles by popularity
  const popularArticles = articles.filter(article => article.isPopular);
  const otherArticles = articles.filter(article => !article.isPopular);

  return (
    <div className="flex-1 p-8 bg-gradient-to-br from-blue-50 to-white min-h-full">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-2xl">
              {category.icon}
            </div>
            <div>
              <h1 className="text-3xl font-medium text-gray-900">{category.name}</h1>
              <p className="text-gray-600 mt-1">{category.description}</p>
            </div>
          </div>
        </div>

        {popularArticles.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              <Star className="w-5 h-5 text-yellow-500 fill-current" />
              <h2 className="text-xl font-medium text-gray-900">Popular Articles</h2>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              {popularArticles.map((article, index) => (
                <button
                  key={article.id}
                  onClick={() => onArticleClick(article)}
                  className={cn(
                    "w-full flex items-center justify-between p-4 text-left hover:bg-blue-50 transition-colors group",
                    index !== popularArticles.length - 1 && "border-b border-gray-100"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <span className="text-blue-700 group-hover:text-blue-800 font-medium">{article.question}</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600" />
                </button>
              ))}
            </div>
          </div>
        )}

        {otherArticles.length > 0 && (
          <div>
            <h2 className="text-xl font-medium text-gray-900 mb-4">
              {popularArticles.length > 0 ? 'All Articles' : 'Articles'}
            </h2>
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              {otherArticles.map((article, index) => (
                <button
                  key={article.id}
                  onClick={() => onArticleClick(article)}
                  className={cn(
                    "w-full flex items-center justify-between p-4 text-left hover:bg-blue-50 transition-colors group",
                    index !== otherArticles.length - 1 && "border-b border-gray-100"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                    <span className="text-blue-700 group-hover:text-blue-800">{article.question}</span>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-blue-600" />
                </button>
              ))}
            </div>
          </div>
        )}

        {articles.length === 0 && (
          <div className="text-center py-16 bg-white rounded-xl border border-gray-200">
            <div className="text-gray-400 mb-4">
              <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No articles found</h3>
            <p className="text-gray-500">No articles found in this category. Try searching or browsing other categories.</p>
          </div>
        )}
      </div>
    </div>
  );
}