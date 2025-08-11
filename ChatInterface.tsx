import { useEffect, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Message } from "@shared/schema";
import { format } from "date-fns";

interface ChatInterfaceProps {
  messages: Message[];
  currentUserId: string;
  onSendMessage: () => void;
}

export default function ChatInterface({ messages, currentUserId }: ChatInterfaceProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  if (messages.length === 0) {
    return (
      <Card className="flex-1 flex items-center justify-center">
        <CardContent className="text-center p-8">
          <h3 className="text-lg font-semibold mb-2">Start Your Conversation</h3>
          <p className="text-connectmind-neutral">
            Send a message to break the ice! Remember, this is about getting to know each other's minds first.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="flex-1 flex flex-col">
      <CardContent className="p-4 flex-1 overflow-y-auto max-h-[500px]">
        <div className="space-y-4">
          {messages.map((message) => {
            const isOwnMessage = message.senderId === currentUserId;
            
            return (
              <div
                key={message.id}
                className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                    isOwnMessage
                      ? 'bg-gradient-to-r from-connectmind-primary to-connectmind-secondary text-white rounded-br-sm'
                      : 'bg-gray-100 text-gray-900 rounded-bl-sm'
                  }`}
                >
                  <p className="text-sm">{message.content}</p>
                  <p className={`text-xs mt-1 ${
                    isOwnMessage ? 'text-white/80' : 'text-gray-500'
                  }`}>
                    {message.createdAt && format(new Date(message.createdAt), 'HH:mm')}
                  </p>
                </div>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>
      </CardContent>
    </Card>
  );
}
