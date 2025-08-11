import type { Express, Request } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer, WebSocket } from "ws";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { 
  insertMatchSchema,
  insertMessageSchema,
  insertReportSchema,
  insertBlockSchema,
  insertUserSchema 
} from "@shared/schema";

// Simple compatibility algorithm
function calculateCompatibility(user1Interests: string[], user2Interests: string[]): number {
  if (!user1Interests || !user2Interests) return 0;
  
  const commonInterests = user1Interests.filter(interest => 
    user2Interests.includes(interest)
  );
  
  const totalInterests = new Set([...user1Interests, ...user2Interests]).size;
  return Math.round((commonInterests.length / totalInterests) * 100);
}

interface AuthenticatedRequest extends Request {
  user?: { claims: { sub: string } };
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: AuthenticatedRequest, res) => {
    try {
      const userId = req.user?.claims?.sub;
      if (!userId) {
        return res.status(401).json({ message: "Unauthorized" });
      }
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Profile routes
  app.patch('/api/profile', isAuthenticated, async (req: AuthenticatedRequest, res) => {
    try {
      const userId = req.user?.claims?.sub;
      if (!userId) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      const profileData = req.body;
      const user = await storage.updateUserProfile(userId, {
        ...profileData,
        isProfileComplete: true
      });
      
      res.json(user);
    } catch (error) {
      console.error("Error updating profile:", error);
      res.status(500).json({ message: "Failed to update profile" });
    }
  });

  // Matching routes
  app.get('/api/matches/potential', isAuthenticated, async (req: AuthenticatedRequest, res) => {
    try {
      const userId = req.user?.claims?.sub;
      if (!userId) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      const currentUser = await storage.getUser(userId);
      if (!currentUser) {
        return res.status(404).json({ message: "User not found" });
      }

      const potentialMatches = await storage.getUsersForMatching(userId, 10);
      
      // Calculate compatibility scores
      const matchesWithScores = potentialMatches.map(user => ({
        ...user,
        compatibilityScore: calculateCompatibility(
          currentUser.interests || [],
          user.interests || []
        )
      }));

      res.json(matchesWithScores);
    } catch (error) {
      console.error("Error fetching potential matches:", error);
      res.status(500).json({ message: "Failed to fetch matches" });
    }
  });

  app.post('/api/matches/like', isAuthenticated, async (req: AuthenticatedRequest, res) => {
    try {
      const userId = req.user?.claims?.sub;
      if (!userId) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      const { targetUserId } = req.body;
      if (!targetUserId) {
        return res.status(400).json({ message: "Target user ID required" });
      }

      // Check if match already exists
      let match = await storage.getMatch(userId, targetUserId);
      
      if (!match) {
        // Create new match
        const currentUser = await storage.getUser(userId);
        const targetUser = await storage.getUser(targetUserId);
        
        if (!currentUser || !targetUser) {
          return res.status(404).json({ message: "User not found" });
        }

        const compatibilityScore = calculateCompatibility(
          currentUser.interests || [],
          targetUser.interests || []
        );

        match = await storage.createMatch({
          userId1: userId,
          userId2: targetUserId,
          compatibilityScore,
          isLiked1: true,
          isLiked2: false,
          isMatched: false,
        });
      } else {
        // Update existing match
        const isUser1 = match.userId1 === userId;
        const updateData: any = {};
        
        if (isUser1) {
          updateData.isLiked1 = true;
          updateData.isMatched = match.isLiked2;
        } else {
          updateData.isLiked2 = true;
          updateData.isMatched = match.isLiked1;
        }

        match = await storage.updateMatch(match.id, updateData);
      }

      res.json(match);
    } catch (error) {
      console.error("Error liking user:", error);
      res.status(500).json({ message: "Failed to like user" });
    }
  });

  app.get('/api/matches', isAuthenticated, async (req: AuthenticatedRequest, res) => {
    try {
      const userId = req.user?.claims?.sub;
      if (!userId) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      const matches = await storage.getMatches(userId);
      res.json(matches);
    } catch (error) {
      console.error("Error fetching matches:", error);
      res.status(500).json({ message: "Failed to fetch matches" });
    }
  });

  // Photo reveal routes
  app.post('/api/matches/:matchId/reveal-photos', isAuthenticated, async (req: AuthenticatedRequest, res) => {
    try {
      const userId = req.user?.claims?.sub;
      if (!userId) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      const matchId = parseInt(req.params.matchId);
      const match = await storage.getMatch(userId, ""); // We need to get match by ID
      
      if (!match) {
        return res.status(404).json({ message: "Match not found" });
      }

      const isUser1 = match.userId1 === userId;
      const updateData: any = {};
      
      if (isUser1) {
        updateData.photosRevealedBy1 = true;
        updateData.mutualPhotosRevealed = match.photosRevealedBy2;
      } else {
        updateData.photosRevealedBy2 = true;
        updateData.mutualPhotosRevealed = match.photosRevealedBy1;
      }

      const updatedMatch = await storage.updateMatch(match.id, updateData);
      res.json(updatedMatch);
    } catch (error) {
      console.error("Error revealing photos:", error);
      res.status(500).json({ message: "Failed to reveal photos" });
    }
  });

  // Message routes
  app.get('/api/matches/:matchId/messages', isAuthenticated, async (req: AuthenticatedRequest, res) => {
    try {
      const userId = req.user?.claims?.sub;
      if (!userId) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      const matchId = parseInt(req.params.matchId);
      const messages = await storage.getMessages(matchId);
      res.json(messages);
    } catch (error) {
      console.error("Error fetching messages:", error);
      res.status(500).json({ message: "Failed to fetch messages" });
    }
  });

  // Safety routes
  app.post('/api/report', isAuthenticated, async (req: AuthenticatedRequest, res) => {
    try {
      const userId = req.user?.claims?.sub;
      if (!userId) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      const reportData = insertReportSchema.parse({
        ...req.body,
        reporterId: userId,
      });

      const report = await storage.createReport(reportData);
      res.json(report);
    } catch (error) {
      console.error("Error creating report:", error);
      res.status(500).json({ message: "Failed to create report" });
    }
  });

  app.post('/api/block', isAuthenticated, async (req: AuthenticatedRequest, res) => {
    try {
      const userId = req.user?.claims?.sub;
      if (!userId) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      const blockData = insertBlockSchema.parse({
        ...req.body,
        blockerId: userId,
      });

      const block = await storage.createBlock(blockData);
      res.json(block);
    } catch (error) {
      console.error("Error creating block:", error);
      res.status(500).json({ message: "Failed to create block" });
    }
  });

  const httpServer = createServer(app);

  // WebSocket server for real-time messaging
  const wss = new WebSocketServer({ server: httpServer, path: '/ws' });

  wss.on('connection', (ws: WebSocket) => {
    console.log('Client connected to WebSocket');

    ws.on('message', async (data: string) => {
      try {
        const message = JSON.parse(data);
        
        if (message.type === 'chat_message') {
          const { matchId, senderId, content } = message;
          
          // Save message to database
          const savedMessage = await storage.createMessage({
            matchId: parseInt(matchId),
            senderId,
            content,
          });

          // Broadcast message to all connected clients
          wss.clients.forEach((client) => {
            if (client.readyState === WebSocket.OPEN) {
              client.send(JSON.stringify({
                type: 'new_message',
                message: savedMessage,
              }));
            }
          });
        }
      } catch (error) {
        console.error('WebSocket message error:', error);
      }
    });

    ws.on('close', () => {
      console.log('Client disconnected from WebSocket');
    });
  });

  return httpServer;
}
