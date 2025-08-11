import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LanguageSelector } from "@/components/ui/language-selector";
import { Link } from "wouter";
import { UserCircle, Heart, MessageCircle, Settings, LogOut, Users, Brain } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from 'react-i18next';

export default function Home() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();
  const { t } = useTranslation();

  // Check if user needs to complete profile
  const { data: userProfile } = useQuery({
    queryKey: ["/api/auth/user"],
    enabled: isAuthenticated,
  });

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

  const handleLogout = () => {
    window.location.href = "/api/logout";
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary divad-pulse"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Brain className="w-8 h-8 text-primary mr-3 divad-pulse" />
              <h1 className="text-2xl font-bold text-primary">DIVAD</h1>
            </div>
            <div className="flex items-center space-x-4">
              <LanguageSelector />
              <Button variant="ghost" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                {t('common.settings')}
              </Button>
              <Button variant="ghost" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                {t('common.logout')}
              </Button>
            </div>
          </div>
        </nav>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">
            {t('common.welcome')}{userProfile?.anonymousName && `, ${userProfile.anonymousName}`}!
          </h2>
          <p className="text-connectmind-neutral">{t('home.subtitle')}</p>
        </div>

        {/* Profile Status */}
        {!userProfile?.isProfileComplete && (
          <Card className="mb-8 border-connectmind-accent bg-gradient-to-r from-connectmind-accent/10 to-orange-500/10">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-connectmind-accent rounded-full flex items-center justify-center mr-4">
                  <UserCircle className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold mb-1">{t('home.completeProfile.title')}</h3>
                  <p className="text-sm text-connectmind-neutral mb-3">
                    {t('home.completeProfile.description')}
                  </p>
                  <Link href="/quiz">
                    <Button className="bg-connectmind-accent hover:bg-orange-600 text-white">
                      <Brain className="w-4 h-4 mr-2" />
                      {t('home.completeProfile.startQuiz')}
                    </Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Main Actions */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <Link href="/matches">
              <CardHeader>
                <CardTitle className="flex items-center text-connectmind-primary">
                  <Users className="w-6 h-6 mr-3" />
                  {t('home.discoverMatches.title')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-connectmind-neutral mb-4">
                  {t('home.discoverMatches.description')}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-connectmind-neutral">
                    {userProfile?.isProfileComplete ? t('home.discoverMatches.readyToMatch') : t('home.discoverMatches.completeProfileFirst')}
                  </span>
                  <div className="w-8 h-8 bg-connectmind-primary/10 rounded-full flex items-center justify-center">
                    <Heart className="w-4 h-4 text-connectmind-primary" />
                  </div>
                </div>
              </CardContent>
            </Link>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardHeader>
              <CardTitle className="flex items-center text-connectmind-secondary">
                <MessageCircle className="w-6 h-6 mr-3" />
                {t('home.conversations.title')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-connectmind-neutral mb-4">
                {t('home.conversations.description')}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-connectmind-neutral">0 {t('home.conversations.activeChats')}</span>
                <div className="w-8 h-8 bg-connectmind-secondary/10 rounded-full flex items-center justify-center">
                  <MessageCircle className="w-4 h-4 text-connectmind-secondary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <Card className="text-center">
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-connectmind-primary mb-1">0</div>
              <div className="text-sm text-connectmind-neutral">{t('home.stats.matches')}</div>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-connectmind-secondary mb-1">0</div>
              <div className="text-sm text-connectmind-neutral">{t('home.stats.conversations')}</div>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardContent className="p-4">
              <div className="text-2xl font-bold text-connectmind-accent mb-1">
                {userProfile?.isProfileComplete ? "100%" : "0%"}
              </div>
              <div className="text-sm text-connectmind-neutral">{t('home.stats.profileComplete')}</div>
            </CardContent>
          </Card>
        </div>

        {/* Tips */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Tips for Better Connections</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 text-sm text-connectmind-neutral">
              <div className="flex items-start">
                <div className="w-2 h-2 bg-connectmind-primary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <span>Complete your personality quiz for better matches</span>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-connectmind-secondary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <span>Be authentic in your conversations - personality matters more than photos</span>
              </div>
              <div className="flex items-start">
                <div className="w-2 h-2 bg-connectmind-accent rounded-full mt-2 mr-3 flex-shrink-0"></div>
                <span>Take time to build trust before revealing personal information</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
