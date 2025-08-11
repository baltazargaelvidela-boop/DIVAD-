import { useState, useEffect, useRef } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import { ArrowLeft, Send, Camera, User, Shield, Flag } from "lucide-react";
import { Message } from "@shared/schema";
import ChatInterface from "@/components/chat/ChatInterface";
import PhotoRevealModal from "@/components/modals/PhotoRevealModal";
import { useTranslation } from 'react-i18next';

export default function Chat() {
  const { matchId } = useParams();
  const { user, isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();
  const { t } = useTranslation();
  const [showPhotoModal, setShowPhotoModal] = useState(false);
  const [ws, setWs] = useState<WebSocket | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: t('messages.unauthorized'),
        description: t('messages.unauthorizedDescription'),
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  // Initialize WebSocket connection
  useEffect(() => {
    if (!isAuthenticated || !user) return;

    const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    const wsUrl = `${protocol}//${window.location.host}/ws`;
    const socket = new WebSocket(wsUrl);

    socket.onopen = () => {
      console.log("Connected to WebSocket");
      setWs(socket);
    };

    socket.onmessage = (event) => {
      const data = JSON.parse(event.data);
      if (data.type === 'new_message') {
        setMessages(prev => [...prev, data.message]);
      }
    };

    socket.onclose = () => {
      console.log("WebSocket connection closed");
      setWs(null);
    };

    return () => {
      socket.close();
    };
  }, [isAuthenticated, user]);

  // Load existing messages
  const { data: existingMessages, isLoading: messagesLoading } = useQuery({
    queryKey: [`/api/matches/${matchId}/messages`],
    enabled: !!matchId && isAuthenticated,
    retry: false,
  });

  useEffect(() => {
    if (existingMessages) {
      setMessages(existingMessages);
    }
  }, [existingMessages]);

  const sendMessage = () => {
    if (!newMessage.trim() || !ws || !user || !matchId) return;

    const messageData = {
      type: 'chat_message',
      matchId: matchId,
      senderId: user.id,
      content: newMessage.trim(),
    };

    ws.send(JSON.stringify(messageData));
    setNewMessage("");
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  if (isLoading || messagesLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-connectmind-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <nav className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link href="/" className="flex items-center text-connectmind-neutral hover:text-connectmind-primary mr-4">
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back
              </Link>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gradient-to-br from-connectmind-primary to-connectmind-secondary rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                <div className="ml-3">
                  <h3 className="font-semibold">Anonymous User</h3>
                  <p className="text-xs text-green-500">Online</p>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowPhotoModal(true)}
                className="text-connectmind-accent border-connectmind-accent hover:bg-connectmind-accent hover:text-white"
              >
                <Camera className="w-4 h-4 mr-1" />
                Reveal Photos?
              </Button>
              <Button variant="ghost" size="sm">
                <Flag className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </nav>
      </header>

      {/* Chat Interface */}
      <div className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-4 flex flex-col">
        <ChatInterface
          messages={messages}
          currentUserId={user?.id || ""}
          onSendMessage={sendMessage}
        />

        {/* Message Input */}
        <Card className="mt-4">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <div className="flex-1">
                <Input
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyDown={handleKeyPress}
                  placeholder="Type a message..."
                  className="border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                />
              </div>
              <Button
                onClick={sendMessage}
                disabled={!newMessage.trim()}
                className="bg-gradient-to-r from-connectmind-primary to-connectmind-secondary text-white"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Photo Reveal Modal */}
      <PhotoRevealModal
        isOpen={showPhotoModal}
        onClose={() => setShowPhotoModal(false)}
        otherUserName="Anonymous User"
        onRequestReveal={() => {
          toast({
            title: "Photo Reveal Requested",
            description: "We'll notify you when they respond to your request.",
          });
          setShowPhotoModal(false);
        }}
      />
    </div>
  );
}
