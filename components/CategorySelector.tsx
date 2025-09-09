import React from 'react';
import { FAQCategory } from '../data/faqData';
import { cn } from './ui/utils';

interface CategorySelectorProps {
  categories: FAQCategory[];
  selectedCategory: string | null;
  onSelectCategory: (categoryId: string) => void;
}

export function CategorySelector({ categories, selectedCategory, onSelectCategory }: CategorySelectorProps) {
  return (
    <div className="space-y-1">
      <div className="text-sm font-medium text-gray-600 mb-3 px-4">
        Choose a topic to get started:
      </div>
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onSelectCategory(category.id)}
          className={cn(
            "w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-gray-50 transition-colors border-b border-gray-100",
            selectedCategory === category.id && "bg-blue-50"
          )}
        >
          <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center bg-gray-100 rounded-full text-xl">
            {category.icon}
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-medium text-gray-900">{category.name}</div>
            <div className="text-sm text-gray-500 truncate">{category.description}</div>
          </div>
          <div className="flex-shrink-0">
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </button>
      ))}
    </div>
  );
}