import React from 'react';
import { FAQItem } from '../data/faqData';
import { Button } from './ui/button';
import { ArrowLeft, ThumbsUp, ThumbsDown, MessageCircle } from 'lucide-react';

interface HelpArticleProps {
  article: FAQItem;
  onBack: () => void;
}

export function HelpArticle({ article, onBack }: HelpArticleProps) {
  return (
    <div className="flex-1 p-8 bg-gradient-to-br from-blue-50 to-white min-h-full">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <Button
            variant="ghost"
            onClick={onBack}
            className="mb-4 p-2 h-auto text-gray-600 hover:text-blue-600 hover:bg-blue-50"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to articles
          </Button>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="p-8">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-3 h-3 bg-blue-600 rounded-full mt-2"></div>
              <div className="flex-1">
                <h1 className="text-3xl font-medium text-gray-900 mb-2">{article.question}</h1>
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <span>OAU Enquiry Center</span>
                  <span>•</span>
                  <span>Updated recently</span>
                </div>
              </div>
            </div>
            
            <div className="prose prose-gray max-w-none">
              <div className="text-gray-700 leading-relaxed whitespace-pre-wrap text-base">
                {article.answer}
              </div>
            </div>
          </div>

          <div className="border-t border-gray-100 p-6 bg-gray-50">
            <div className="text-center">
              <p className="text-gray-700 mb-4 font-medium">Was this article helpful?</p>
              <div className="flex items-center justify-center gap-3">
                <Button variant="outline" className="flex items-center gap-2 hover:bg-green-50 hover:border-green-200">
                  <ThumbsUp className="w-4 h-4" />
                  Yes, helpful
                </Button>
                <Button variant="outline" className="flex items-center gap-2 hover:bg-red-50 hover:border-red-200">
                  <ThumbsDown className="w-4 h-4" />
                  Needs improvement
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl border border-gray-200">
            <div className="flex items-center gap-3 mb-4">
              <MessageCircle className="w-6 h-6 text-blue-600" />
              <h3 className="font-medium text-gray-900">Still need help?</h3>
            </div>
            <p className="text-gray-600 mb-4">If this article didn't answer your question, you can contact our student support team at OAU.</p>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">Contact Support</Button>
          </div>

          <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
            <h3 className="font-medium text-gray-900 mb-4">Quick OAU Resources</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="text-blue-700 hover:text-blue-800 hover:underline">📞 Student Services: +234 803 XXX XXXX</a></li>
              <li><a href="#" className="text-blue-700 hover:text-blue-800 hover:underline">🌐 OAU Student Portal</a></li>
              <li><a href="#" className="text-blue-700 hover:text-blue-800 hover:underline">📧 Academic Registry</a></li>
              <li><a href="#" className="text-blue-700 hover:text-blue-800 hover:underline">📍 Campus Map &amp; Directions</a></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}