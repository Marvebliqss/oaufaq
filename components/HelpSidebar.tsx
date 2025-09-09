import React, { useState } from 'react';
import { FAQCategory } from '../data/faqData';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { cn } from './ui/utils';

interface HelpSidebarProps {
  categories: FAQCategory[];
  selectedCategory: string | null;
  onSelectCategory: (categoryId: string) => void;
  className?: string;
}

export function HelpSidebar({ categories, selectedCategory, onSelectCategory, className }: HelpSidebarProps) {
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set([selectedCategory].filter(Boolean)));

  const toggleCategory = (categoryId: string) => {
    const newExpanded = new Set(expandedCategories);
    if (newExpanded.has(categoryId)) {
      newExpanded.delete(categoryId);
    } else {
      newExpanded.add(categoryId);
    }
    setExpandedCategories(newExpanded);
  };

  const handleCategoryClick = (categoryId: string) => {
    onSelectCategory(categoryId);
    toggleCategory(categoryId);
  };

  return (
    <div className={cn("w-80 bg-white border-r border-gray-200 h-full overflow-y-auto", className)}>
      <div className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-medium text-lg">🎓</span>
          </div>
          <div>
            <h1 className="text-lg font-medium text-gray-900 leading-tight">OBAFEMI AWOLOWO UNIVERSITY</h1>
            <p className="text-sm text-blue-600 font-medium">ENQUIRY</p>
          </div>
        </div>
        
        <nav className="space-y-1">
          {categories.map((category) => {
            const isExpanded = expandedCategories.has(category.id);
            const isSelected = selectedCategory === category.id;
            
            return (
              <div key={category.id}>
                <button
                  onClick={() => handleCategoryClick(category.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-3 text-left rounded-lg transition-colors",
                    isSelected 
                      ? "bg-blue-50 text-blue-700 border border-blue-200" 
                      : "hover:bg-gray-50 text-gray-700"
                  )}
                >
                  <span className="text-lg">{category.icon}</span>
                  <div className="flex-1">
                    <div className="font-medium">{category.name}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{category.description}</div>
                  </div>
                  {category.subcategories && (
                    <div className="flex-shrink-0">
                      {isExpanded ? (
                        <ChevronDown className="w-4 h-4" />
                      ) : (
                        <ChevronRight className="w-4 h-4" />
                      )}
                    </div>
                  )}
                </button>
                
                {isExpanded && category.subcategories && (
                  <div className="ml-8 mt-1 space-y-1">
                    {category.subcategories.map((subcategory) => (
                      <button
                        key={subcategory.id}
                        className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                      >
                        {subcategory.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>
    </div>
  );
}