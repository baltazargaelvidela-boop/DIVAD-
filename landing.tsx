import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { LanguageSelector } from "@/components/ui/language-selector";
import { Heart, MessageCircle, Shield, Users, Brain, Camera, Lock, ShieldQuestion, EyeOff, Ban, Headset, CheckCircle, Play } from "lucide-react";
import { useTranslation } from 'react-i18next';

export default function Landing() {
  const { t } = useTranslation();
  
  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Brain className="w-8 h-8 text-primary mr-3 divad-pulse" />
              <h1 className="text-2xl font-bold text-primary">DIVAD</h1>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <a href="#how-it-works" className="text-muted-foreground hover:text-primary px-3 py-2 text-sm font-medium transition-colors divad-hover-lift">{t('nav.howItWorks')}</a>
                <a href="#features" className="text-muted-foreground hover:text-primary px-3 py-2 text-sm font-medium transition-colors divad-hover-lift">{t('nav.features')}</a>
                <a href="#safety" className="text-muted-foreground hover:text-primary px-3 py-2 text-sm font-medium transition-colors divad-hover-lift">{t('nav.safety')}</a>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <LanguageSelector />
              <Button variant="ghost" onClick={handleLogin} className="text-muted-foreground hover:text-primary divad-hover-lift">
                {t('common.signIn')}
              </Button>
              <Button onClick={handleLogin} className="bg-primary hover:bg-primary/90 text-primary-foreground divad-hover-lift divad-glow">
                {t('common.getStarted')}
              </Button>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative divad-gradient py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center divad-slide-up relative">
            <div className="absolute inset-0 divad-glow opacity-20 rounded-full blur-3xl"></div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 relative z-10 divad-neon-text">
              {t('landing.hero.title')}
            </h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8 leading-relaxed relative z-10">
              {t('landing.hero.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                onClick={handleLogin} 
                className="bg-white text-primary hover:bg-white/90 px-8 py-3 text-lg font-medium divad-hover-lift divad-glow relative z-10"
              >
                <Brain className="w-5 h-5 mr-2" />
                {t('landing.hero.startMatching')}
              </Button>
              <Button 
                variant="outline" 
                className="border-white/30 text-white hover:bg-white/10 divad-glass px-8 py-3 text-lg font-medium divad-hover-lift relative z-10"
              >
                <Play className="w-4 h-4 mr-2" />
                {t('landing.hero.watchDemo')}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">{t('landing.howItWorks.title')}</h2>
            <p className="text-xl text-connectmind-neutral max-w-2xl mx-auto">{t('landing.howItWorks.subtitle')}</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center group animate-fade-in">
              <div className="gradient-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform text-white">
                <ShieldQuestion className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-4">1. Anonymous Profile</h3>
              <p className="text-connectmind-neutral">Create your profile with interests and personality traits. No photos required - your mind is what matters.</p>
            </div>
            
            <div className="text-center group animate-fade-in">
              <div className="gradient-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform text-white">
                <Heart className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-4">2. Smart Matching</h3>
              <p className="text-connectmind-neutral">Our algorithm matches you based on personality compatibility and shared interests, not appearance.</p>
            </div>
            
            <div className="text-center group animate-fade-in">
              <div className="gradient-accent w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform text-white">
                <MessageCircle className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold mb-4">3. Safe Conversations</h3>
              <p className="text-connectmind-neutral">Chat safely and reveal photos only when both people are ready. Build trust through meaningful conversations.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gradient-to-br from-slate-50 to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Built for Meaningful Connections</h2>
            <p className="text-xl text-connectmind-neutral max-w-2xl mx-auto">Features designed to prioritize personality over appearance</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-gradient-to-br from-connectmind-primary/5 to-connectmind-secondary/5 hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-connectmind-primary rounded-xl flex items-center justify-center mb-4">
                  <ShieldQuestion className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Anonymous Profiles</h3>
                <p className="text-connectmind-neutral">Start conversations without the pressure of physical appearance. Let your personality shine first.</p>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-connectmind-secondary/5 to-connectmind-accent/5 hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-connectmind-secondary rounded-xl flex items-center justify-center mb-4">
                  <Brain className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Personality Matching</h3>
                <p className="text-connectmind-neutral">Advanced algorithm that matches based on interests, values, and personality compatibility.</p>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-connectmind-accent/5 to-green-500/5 hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-connectmind-accent rounded-xl flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Mutual Consent</h3>
                <p className="text-connectmind-neutral">Photos are revealed only when both people agree. Build trust before sharing personal details.</p>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-green-500/5 to-connectmind-primary/5 hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mb-4">
                  <Lock className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Secure Messaging</h3>
                <p className="text-connectmind-neutral">End-to-end encrypted conversations with built-in safety features and moderation tools.</p>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-purple-500/5 to-connectmind-secondary/5 hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Community Guidelines</h3>
                <p className="text-connectmind-neutral">Strong community standards with reporting and blocking features to ensure a safe environment.</p>
              </CardContent>
            </Card>
            
            <Card className="bg-gradient-to-br from-indigo-500/5 to-connectmind-accent/5 hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-indigo-500 rounded-xl flex items-center justify-center mb-4">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Meaningful Connections</h3>
                <p className="text-connectmind-neutral">Focus on quality over quantity with thoughtful matching and conversation starters.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Safety & Trust Section */}
      <section id="safety" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Your Safety is Our Priority</h2>
            <p className="text-xl text-connectmind-neutral max-w-2xl mx-auto">Built with privacy and safety at the core</p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center mt-1 mr-4 flex-shrink-0">
                  <ShieldQuestion className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Anonymous by Design</h3>
                  <p className="text-connectmind-neutral">Your real identity stays private until you choose to share it. No personal information is required to start connecting.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center mt-1 mr-4 flex-shrink-0">
                  <EyeOff className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">No Photos, No Pressure</h3>
                  <p className="text-connectmind-neutral">Connect based on personality and interests first. Photos are only shared when both people are ready.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center mt-1 mr-4 flex-shrink-0">
                  <Ban className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">Block & Report</h3>
                  <p className="text-connectmind-neutral">Easy-to-use safety tools to block inappropriate users and report concerning behavior to our moderation team.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center mt-1 mr-4 flex-shrink-0">
                  <Headset className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">24/7 Support</h3>
                  <p className="text-connectmind-neutral">Our safety team is available around the clock to address any concerns and maintain a positive community.</p>
                </div>
              </div>
            </div>
            
            <Card className="shadow-2xl">
              <CardContent className="p-8">
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="font-bold text-xl mb-2">Safe Space Guarantee</h3>
                  <p className="text-connectmind-neutral text-sm">Connecting minds, protecting hearts</p>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-xl">
                    <span className="text-sm font-medium">Privacy Protection</span>
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-blue-50 rounded-xl">
                    <span className="text-sm font-medium">Encrypted Messages</span>
                    <CheckCircle className="w-5 h-5 text-blue-500" />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-purple-50 rounded-xl">
                    <span className="text-sm font-medium">Anonymous Profiles</span>
                    <CheckCircle className="w-5 h-5 text-purple-500" />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-orange-50 rounded-xl">
                    <span className="text-sm font-medium">Mutual Consent</span>
                    <CheckCircle className="w-5 h-5 text-orange-500" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-connectmind-primary to-connectmind-secondary">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Ready to Connect Through Your Mind?
          </h2>
          <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
            Join thousands who are finding meaningful connections based on personality, not photos.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              onClick={handleLogin}
              className="bg-white text-connectmind-primary hover:bg-gray-100 px-8 py-4 text-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
            >
              Start Your Anonymous Journey
            </Button>
            <Button 
              variant="outline" 
              className="border-2 border-white text-white hover:bg-white hover:text-connectmind-primary px-8 py-4 text-lg font-semibold transition-all"
            >
              Learn More About Safety
            </Button>
          </div>
          <p className="text-indigo-200 text-sm mt-6">
            <Lock className="w-4 h-4 inline mr-2" />
            100% anonymous sign-up • No photos required • Free to start
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="col-span-2">
              <h3 className="text-2xl font-bold mb-4">ConnectMind</h3>
              <p className="text-slate-300 mb-4 max-w-md">
                The anonymous social network that prioritizes meaningful connections through personality and interests, not appearance.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-slate-300">
                <li><a href="#how-it-works" className="hover:text-white transition-colors">How it Works</a></li>
                <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#safety" className="hover:text-white transition-colors">Safety</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-slate-300">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Community Guidelines</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-800 mt-8 pt-8 text-center text-slate-400">
            <p>&copy; 2024 ConnectMind. All rights reserved. Built for meaningful connections.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
