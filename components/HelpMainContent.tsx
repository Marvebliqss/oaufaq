import React from 'react';
import { Input } from './ui/input';
import { Card, CardContent } from './ui/card';
import { Search } from 'lucide-react';
import { popularTopics } from '../data/faqData';

interface HelpMainContentProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onTopicClick: (topicId: string) => void;
}

export function HelpMainContent({ searchQuery, onSearchChange, onTopicClick }: HelpMainContentProps) {
  return (
    <div className="flex-1 p-8 bg-gradient-to-br from-blue-50 to-white min-h-full">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-2xl">🎓</span>
            </div>
            <h1 className="text-4xl font-medium text-gray-900 mb-2">OBAFEMI AWOLOWO UNIVERSITY</h1>
            <h2 className="text-2xl font-medium text-blue-600 mb-4">ENQUIRY CENTER</h2>
            <p className="text-gray-600 text-lg">Find answers to frequently asked questions about university life, academics, and services at OAU.</p>
          </div>
          
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="Search help articles..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-12 h-14 text-base bg-white border-gray-200 rounded-xl shadow-sm"
            />
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-2xl font-medium text-gray-900 mb-6 text-center">Popular Topics</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {popularTopics.map((topic) => (
              <Card 
                key={topic.id}
                className="cursor-pointer hover:shadow-lg hover:border-blue-200 transition-all border-gray-200 bg-white"
                onClick={() => onTopicClick(topic.id)}
              >
                <CardContent className="p-6">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4 text-3xl">
                      {topic.icon}
                    </div>
                    <h3 className="font-medium text-gray-900 mb-3">{topic.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{topic.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="border-t border-gray-200 pt-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-sm text-gray-600">
            <div>
              <h3 className="font-medium text-gray-900 mb-3">Academic Support</h3>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-blue-600">Tutoring Services</a></li>
                <li><a href="#" className="hover:text-blue-600">Academic Advising</a></li>
                <li><a href="#" className="hover:text-blue-600">Study Resources</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 mb-3">Student Life</h3>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-blue-600">Campus Activities</a></li>
                <li><a href="#" className="hover:text-blue-600">Housing</a></li>
                <li><a href="#" className="hover:text-blue-600">Dining Services</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 mb-3">Resources</h3>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-blue-600">Hezekiah Oluwasanmi Library</a></li>
                <li><a href="#" className="hover:text-blue-600">IT Services</a></li>
                <li><a href="#" className="hover:text-blue-600">Career Center</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 mb-3">Quick Links</h3>
              <ul className="space-y-2">
                <li><a href="#" className="hover:text-blue-600">Student Portal</a></li>
                <li><a href="#" className="hover:text-blue-600">Course Catalog</a></li>
                <li><a href="#" className="hover:text-blue-600">Academic Calendar</a></li>
              </ul>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-gray-200 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span>©️ 2025 Obafemi Awolowo University Enquiry Center</span>
            </div>
            <div className="text-sm text-gray-500">
              Need more help? <a href="#" className="text-blue-600 hover:underline">Contact Support</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}