import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Camera, Shield, CheckCircle } from "lucide-react";

interface PhotoRevealModalProps {
  isOpen: boolean;
  onClose: () => void;
  otherUserName: string;
  onRequestReveal: () => void;
}

export default function PhotoRevealModal({
  isOpen,
  onClose,
  otherUserName,
  onRequestReveal,
}: PhotoRevealModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <div className="text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-connectmind-accent to-orange-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Camera className="w-8 h-8 text-white" />
            </div>
            <DialogTitle className="text-xl font-semibold mb-2">
              Ready to Share Photos?
            </DialogTitle>
            <p className="text-connectmind-neutral">
              Both you and <span className="font-medium">{otherUserName}</span> need to agree to reveal photos.
            </p>
          </div>
        </DialogHeader>

        <div className="space-y-4">
          <div className="flex items-center p-4 bg-green-50 rounded-xl">
            <CheckCircle className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
            <span className="text-sm">You've built a great connection through conversation</span>
          </div>
          <div className="flex items-center p-4 bg-blue-50 rounded-xl">
            <Shield className="w-5 h-5 text-blue-500 mr-3 flex-shrink-0" />
            <span className="text-sm">Your photos are shared securely and privately</span>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <Button
            variant="outline"
            onClick={onClose}
            className="flex-1"
          >
            Not Yet
          </Button>
          <Button
            onClick={onRequestReveal}
            className="flex-1 bg-gradient-to-r from-connectmind-primary to-connectmind-secondary hover:from-connectmind-primary hover:to-connectmind-secondary/80 text-white"
          >
            Request Reveal
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
