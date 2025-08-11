import {
  users,
  matches,
  messages,
  reports,
  blocks,
  type User,
  type UpsertUser,
  type Match,
  type Message,
  type Report,
  type Block,
  type InsertMatch,
  type InsertMessage,
  type InsertReport,
  type InsertBlock,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, or, not, inArray, sql, desc } from "drizzle-orm";

export interface IStorage {
  // User operations (mandatory for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Profile operations
  updateUserProfile(id: string, data: Partial<User>): Promise<User>;
  getUsersForMatching(currentUserId: string, limit: number): Promise<User[]>;
  
  // Match operations
  createMatch(match: InsertMatch): Promise<Match>;
  getMatch(userId1: string, userId2: string): Promise<Match | undefined>;
  getMatches(userId: string): Promise<Match[]>;
  updateMatch(matchId: number, data: Partial<Match>): Promise<Match>;
  
  // Message operations
  createMessage(message: InsertMessage): Promise<Message>;
  getMessages(matchId: number): Promise<Message[]>;
  
  // Safety operations
  createReport(report: InsertReport): Promise<Report>;
  createBlock(block: InsertBlock): Promise<Block>;
  isBlocked(userId1: string, userId2: string): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  async updateUserProfile(id: string, data: Partial<User>): Promise<User> {
    const [user] = await db
      .update(users)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return user;
  }

  async getUsersForMatching(currentUserId: string, limit: number): Promise<User[]> {
    // Get users that:
    // 1. Are not the current user
    // 2. Have complete profiles
    // 3. Are not already matched or blocked
    const blockedUserIds = await db
      .select({ id: blocks.blockedId })
      .from(blocks)
      .where(eq(blocks.blockerId, currentUserId));

    const blockedIds = blockedUserIds.map(b => b.id);

    const existingMatchUserIds = await db
      .select({ 
        userId: sql<string>`CASE WHEN ${matches.userId1} = ${currentUserId} THEN ${matches.userId2} ELSE ${matches.userId1} END`.as('userId')
      })
      .from(matches)
      .where(or(eq(matches.userId1, currentUserId), eq(matches.userId2, currentUserId)));

    const matchedIds = existingMatchUserIds.map(m => m.userId);

    const excludeIds = [currentUserId, ...blockedIds, ...matchedIds];

    return await db
      .select()
      .from(users)
      .where(
        and(
          not(inArray(users.id, excludeIds)),
          eq(users.isProfileComplete, true)
        )
      )
      .limit(limit);
  }

  async createMatch(match: InsertMatch): Promise<Match> {
    const [newMatch] = await db.insert(matches).values(match).returning();
    return newMatch;
  }

  async getMatch(userId1: string, userId2: string): Promise<Match | undefined> {
    const [match] = await db
      .select()
      .from(matches)
      .where(
        or(
          and(eq(matches.userId1, userId1), eq(matches.userId2, userId2)),
          and(eq(matches.userId1, userId2), eq(matches.userId2, userId1))
        )
      );
    return match;
  }

  async getMatches(userId: string): Promise<Match[]> {
    return await db
      .select()
      .from(matches)
      .where(
        and(
          or(eq(matches.userId1, userId), eq(matches.userId2, userId)),
          eq(matches.isMatched, true)
        )
      )
      .orderBy(desc(matches.createdAt));
  }

  async updateMatch(matchId: number, data: Partial<Match>): Promise<Match> {
    const [match] = await db
      .update(matches)
      .set(data)
      .where(eq(matches.id, matchId))
      .returning();
    return match;
  }

  async createMessage(message: InsertMessage): Promise<Message> {
    const [newMessage] = await db.insert(messages).values(message).returning();
    return newMessage;
  }

  async getMessages(matchId: number): Promise<Message[]> {
    return await db
      .select()
      .from(messages)
      .where(eq(messages.matchId, matchId))
      .orderBy(messages.createdAt);
  }

  async createReport(report: InsertReport): Promise<Report> {
    const [newReport] = await db.insert(reports).values(report).returning();
    return newReport;
  }

  async createBlock(block: InsertBlock): Promise<Block> {
    const [newBlock] = await db.insert(blocks).values(block).returning();
    return newBlock;
  }

  async isBlocked(userId1: string, userId2: string): Promise<boolean> {
    const [block] = await db
      .select()
      .from(blocks)
      .where(
        or(
          and(eq(blocks.blockerId, userId1), eq(blocks.blockedId, userId2)),
          and(eq(blocks.blockerId, userId2), eq(blocks.blockedId, userId1))
        )
      );
    return !!block;
  }
}

export const storage = new DatabaseStorage();
