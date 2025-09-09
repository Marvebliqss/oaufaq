import React from 'react';
import { cn } from './ui/utils';

interface ChatBubbleProps {
  message: string;
  isUser?: boolean;
  timestamp?: string;
  className?: string;
}

export function ChatBubble({ message, isUser = false, timestamp, className }: ChatBubbleProps) {
  return (
    <div className={cn(
      "flex w-full mb-4",
      isUser ? "justify-end" : "justify-start",
      className
    )}>
      <div className={cn(
        "max-w-[80%] px-4 py-2 rounded-2xl relative",
        isUser 
          ? "bg-[#dcf8c6] text-gray-800 rounded-br-sm" 
          : "bg-white text-gray-800 rounded-bl-sm shadow-sm border border-gray-100"
      )}>
        <p className="text-sm leading-relaxed whitespace-pre-wrap">{message}</p>
        {timestamp && (
          <div className={cn(
            "text-xs mt-1 opacity-70",
            isUser ? "text-gray-600" : "text-gray-500"
          )}>
            {timestamp}
          </div>
        )}
      </div>
    </div>
  );
}