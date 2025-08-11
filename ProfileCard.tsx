import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { User, Heart, X, MapPin, Calendar } from "lucide-react";
import { User as UserType } from "@shared/schema";
import { useTranslation } from 'react-i18next';

interface ProfileCardProps {
  match: UserType & { compatibilityScore: number };
  onLike: () => void;
  onPass: () => void;
  isLiking: boolean;
}

export default function ProfileCard({ match, onLike, onPass, isLiking }: ProfileCardProps) {
  const { t } = useTranslation();
  
  return (
    <Card className="divad-gradient shadow-lg divad-slide-up divad-glass divad-hover-lift">
      <CardContent className="p-6">
        <div className="flex items-center mb-4">
          <div className="w-12 h-12 divad-gradient rounded-full flex items-center justify-center divad-glow">
            <User className="w-6 h-6 text-white" />
          </div>
          <div className="ml-4">
            <h4 className="font-semibold text-lg text-white">{match.anonymousName}</h4>
            <p className="text-sm text-white/90 font-medium divad-neon-text">
              {match.compatibilityScore}% {t('matches.compatibility')}
            </p>
          </div>
        </div>

        <div className="flex items-center text-sm text-white/80 mb-2">
          <Calendar className="w-4 h-4 mr-1" />
          <span>{match.age} {t('matches.yearsOld')}</span>
          {match.location && (
            <>
              <span className="mx-2">•</span>
              <MapPin className="w-4 h-4 mr-1" />
              <span>{match.location}</span>
            </>
          )}
        </div>

        <p className="text-sm text-white/90 mb-4 line-clamp-3">
          {match.bio}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {match.interests?.slice(0, 6).map((interest) => (
            <Badge
              key={interest}
              variant="outline"
              className="text-xs bg-white/20 text-white border-white/30 divad-glass"
            >
              {interest}
            </Badge>
          ))}
          {(match.interests?.length || 0) > 6 && (
            <Badge variant="outline" className="text-xs bg-white/20 text-white border-white/30 divad-glass">
              +{(match.interests?.length || 0) - 6} more
            </Badge>
          )}
        </div>

        <div className="flex gap-3">
          <Button
            onClick={onPass}
            variant="outline"
            className="flex-1 py-3 bg-white/10 border-white/30 text-white hover:bg-white/20 divad-glass divad-hover-lift"
            disabled={isLiking}
          >
            <X className="w-5 h-5" />
          </Button>
          <Button
            onClick={onLike}
            className="flex-1 py-3 bg-white text-primary hover:bg-white/90 divad-hover-lift divad-glow"
            disabled={isLiking}
          >
            <Heart className={`w-5 h-5 ${isLiking ? 'divad-pulse' : ''}`} />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
