import React from 'react';
import { FAQItem } from '../data/faqData';
import { cn } from './ui/utils';

interface QuestionListProps {
  questions: FAQItem[];
  onSelectQuestion: (question: FAQItem) => void;
}

export function QuestionList({ questions, onSelectQuestion }: QuestionListProps) {
  if (questions.length === 0) {
    return (
      <div className="flex items-center justify-center h-32 text-gray-500">
        <div className="text-center">
          <div className="text-2xl mb-2">🔍</div>
          <div>No questions found</div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-1">
      {questions.map((question) => (
        <button
          key={question.id}
          onClick={() => onSelectQuestion(question)}
          className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-gray-50 transition-colors border-b border-gray-100"
        >
          <div className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-blue-100 rounded-full">
            <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-medium text-gray-900 line-clamp-2">{question.question}</div>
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