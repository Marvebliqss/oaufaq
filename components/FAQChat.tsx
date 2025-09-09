import React, { useState, useEffect, useRef } from 'react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { ChatBubble } from './ChatBubble';
import { CategorySelector } from './CategorySelector';
import { QuestionList } from './QuestionList';
import { faqData, faqCategories, FAQItem } from '../data/faqData';
import { Search, ArrowLeft, Home } from 'lucide-react';

export function FAQChat() {
  const [currentView, setCurrentView] = useState<'categories' | 'questions' | 'chat'>('categories');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [chatMessages, setChatMessages] = useState<Array<{
    message: string;
    isUser: boolean;
    timestamp: string;
  }>>([]);
  const [filteredQuestions, setFilteredQuestions] = useState<FAQItem[]>([]);
  
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  useEffect(() => {
    if (selectedCategory) {
      const categoryQuestions = faqData.filter(q => q.category === selectedCategory);
      if (searchQuery) {
        const filtered = categoryQuestions.filter(q =>
          q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
          q.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
          q.keywords.some(k => k.toLowerCase().includes(searchQuery.toLowerCase()))
        );
        setFilteredQuestions(filtered);
      } else {
        setFilteredQuestions(categoryQuestions);
      }
    } else if (searchQuery) {
      const filtered = faqData.filter(q =>
        q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        q.keywords.some(k => k.toLowerCase().includes(searchQuery.toLowerCase()))
      );
      setFilteredQuestions(filtered);
    } else {
      setFilteredQuestions([]);
    }
  }, [selectedCategory, searchQuery]);

  const handleSelectCategory = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setCurrentView('questions');
    setSearchQuery('');
  };

  const handleSelectQuestion = (question: FAQItem) => {
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    setChatMessages([
      { message: question.question, isUser: true, timestamp },
      { message: question.answer, isUser: false, timestamp }
    ]);
    setCurrentView('chat');
  };

  const handleBack = () => {
    if (currentView === 'chat') {
      setCurrentView('questions');
      setChatMessages([]);
    } else if (currentView === 'questions') {
      setCurrentView('categories');
      setSelectedCategory(null);
      setSearchQuery('');
    }
  };

  const handleHome = () => {
    setCurrentView('categories');
    setSelectedCategory(null);
    setSearchQuery('');
    setChatMessages([]);
  };

  const getCurrentTitle = () => {
    if (currentView === 'categories') return 'University FAQ';
    if (currentView === 'questions') {
      const category = faqCategories.find(c => c.id === selectedCategory);
      return category?.name || 'Questions';
    }
    return 'FAQ Assistant';
  };

  return (
    <div className="max-w-md mx-auto h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-[#075e54] text-white px-4 py-3 flex items-center gap-3">
        {currentView !== 'categories' && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleBack}
            className="text-white hover:bg-white/10 p-1 h-auto"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
        )}
        <div className="flex-1">
          <h1 className="font-medium">{getCurrentTitle()}</h1>
          <div className="text-sm text-green-100">
            {currentView === 'categories' && 'How can we help you today?'}
            {currentView === 'questions' && `${filteredQuestions.length} questions available`}
            {currentView === 'chat' && 'Typically replies instantly'}
          </div>
        </div>
        {currentView !== 'categories' && (
          <Button
            variant="ghost"
            size="sm"
            onClick={handleHome}
            className="text-white hover:bg-white/10 p-1 h-auto"
          >
            <Home className="w-5 h-5" />
          </Button>
        )}
      </div>

      {/* Search Bar */}
      {(currentView === 'questions' || (currentView === 'categories' && searchQuery)) && (
        <div className="p-4 bg-white border-b">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search questions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-gray-50 border-gray-200"
            />
          </div>
        </div>
      )}

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        {currentView === 'categories' && !searchQuery && (
          <div className="h-full overflow-y-auto bg-white">
            <CategorySelector
              categories={faqCategories}
              selectedCategory={selectedCategory}
              onSelectCategory={handleSelectCategory}
            />
          </div>
        )}

        {(currentView === 'questions' || (currentView === 'categories' && searchQuery)) && (
          <div className="h-full overflow-y-auto bg-white">
            <QuestionList
              questions={filteredQuestions}
              onSelectQuestion={handleSelectQuestion}
            />
          </div>
        )}

        {currentView === 'chat' && (
          <div className="h-full flex flex-col">
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#e5ddd5]">
              <ChatBubble
                message="Hello! I'm here to help you with university information. What would you like to know?"
                isUser={false}
                timestamp="Now"
              />
              {chatMessages.map((msg, index) => (
                <ChatBubble
                  key={index}
                  message={msg.message}
                  isUser={msg.isUser}
                  timestamp={msg.timestamp}
                />
              ))}
              <div ref={chatEndRef} />
            </div>
            
            {/* Chat Input Area */}
            <div className="p-4 bg-white border-t">
              <div className="text-center">
                <Button
                  variant="outline"
                  onClick={handleBack}
                  className="text-sm"
                >
                  Ask Another Question
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}