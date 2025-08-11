import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { User as UserIcon, Heart, X, MessageCircle, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { User } from "@shared/schema";
import ProfileCard from "@/components/matching/ProfileCard";
import { useTranslation } from 'react-i18next';

interface PotentialMatch extends User {
  compatibilityScore: number;
}

export default function Matches() {
  const { isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [currentMatchIndex, setCurrentMatchIndex] = useState(0);
  const { t } = useTranslation();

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

  const { 
    data: potentialMatches, 
    isLoading: matchesLoading, 
    error: matchesError 
  } = useQuery({
    queryKey: ["/api/matches/potential"],
    retry: false,
  });

  const likeMutation = useMutation({
    mutationFn: async (targetUserId: string) => {
      return await apiRequest("POST", "/api/matches/like", { targetUserId });
    },
    onSuccess: (data: any) => {
      if (data?.isMatched) {
        toast({
          title: "It's a Match! 🎉",
          description: "You both liked each other! Start chatting now.",
        });
      } else {
        toast({
          title: "Liked!",
          description: "If they like you back, you'll get a match.",
        });
      }
      setCurrentMatchIndex(prev => prev + 1);
      queryClient.invalidateQueries({ queryKey: ["/api/matches/potential"] });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to like user. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleLike = () => {
    const currentMatch = (potentialMatches as PotentialMatch[])?.[currentMatchIndex];
    if (currentMatch) {
      likeMutation.mutate(currentMatch.id);
    }
  };

  const handlePass = () => {
    setCurrentMatchIndex(prev => prev + 1);
  };

  if (isLoading || matchesLoading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <header className="bg-white shadow-sm border-b">
          <nav className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center h-16">
              <Link href="/" className="flex items-center text-connectmind-neutral hover:text-connectmind-primary">
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back
              </Link>
              <h1 className="text-2xl font-bold text-connectmind-primary ml-4">Discover Matches</h1>
            </div>
          </nav>
        </header>

        <div className="max-w-md mx-auto px-4 py-8">
          <Card>
            <CardContent className="p-6">
              <Skeleton className="w-12 h-12 rounded-full mb-4" />
              <Skeleton className="h-6 w-32 mb-2" />
              <Skeleton className="h-4 w-24 mb-4" />
              <Skeleton className="h-20 w-full mb-4" />
              <div className="flex gap-2 mb-4">
                <Skeleton className="h-6 w-16 rounded-full" />
                <Skeleton className="h-6 w-16 rounded-full" />
                <Skeleton className="h-6 w-16 rounded-full" />
              </div>
              <div className="flex gap-3">
                <Skeleton className="h-12 flex-1 rounded-xl" />
                <Skeleton className="h-12 flex-1 rounded-xl" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (matchesError) {
    if (isUnauthorizedError(matchesError as Error)) {
      return null; // Will redirect via useEffect
    }
  }

  const currentMatch = (potentialMatches as PotentialMatch[])?.[currentMatchIndex];
  const hasMoreMatches = currentMatchIndex < ((potentialMatches as PotentialMatch[])?.length || 0);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <nav className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center text-muted-foreground hover:text-primary divad-hover-lift">
              <ArrowLeft className="w-5 h-5 mr-2" />
              {t('common.back')}
            </Link>
            <h1 className="text-2xl font-bold text-primary divad-neon-text">{t('matches.title')}</h1>
            <div className="text-sm text-connectmind-neutral">
              {currentMatchIndex + 1} / {(potentialMatches as PotentialMatch[])?.length || 0}
            </div>
          </div>
        </nav>
      </header>

      <div className="max-w-md mx-auto px-4 py-8">
        {!hasMoreMatches || !currentMatch ? (
          <Card className="text-center">
            <CardContent className="p-8">
              <div className="w-16 h-16 bg-connectmind-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-connectmind-primary" />
              </div>
              <h2 className="text-xl font-semibold mb-2">{t('matches.noMoreMatches.title')}</h2>
              <p className="text-connectmind-neutral mb-6">
                {t('matches.noMoreMatches.description')}
              </p>
              <Link href="/">
                <Button className="bg-connectmind-primary hover:bg-connectmind-primary/80">
                  {t('matches.noMoreMatches.backToHome')}
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <ProfileCard
            match={currentMatch}
            onLike={handleLike}
            onPass={handlePass}
            isLiking={likeMutation.isPending}
          />
        )}
      </div>
    </div>
  );
}
