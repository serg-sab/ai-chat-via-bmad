import { db } from '@/lib/db';
import { users, conversations, messages, reports } from '@/lib/db/schema';
import { eq, desc, count, sql, gte, and } from 'drizzle-orm';

// User management
export async function getAllUsers() {
  return db
    .select({
      id: users.id,
      email: users.email,
      name: users.name,
      isAdmin: users.isAdmin,
      createdAt: users.createdAt,
      deletionRequestedAt: users.deletionRequestedAt,
    })
    .from(users)
    .orderBy(desc(users.createdAt));
}

export async function getUserById(id: string) {
  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.id, id));
  return user ?? null;
}

export async function getUserStats(userId: string) {
  const [conversationCount] = await db
    .select({ count: count() })
    .from(conversations)
    .where(eq(conversations.userId, userId));

  const [messageCount] = await db
    .select({ count: count() })
    .from(messages)
    .innerJoin(conversations, eq(messages.conversationId, conversations.id))
    .where(eq(conversations.userId, userId));

  return {
    conversations: conversationCount?.count ?? 0,
    messages: messageCount?.count ?? 0,
  };
}

// Dashboard statistics
export async function getDashboardStats() {
  const now = new Date();
  const last24h = new Date(now.getTime() - 24 * 60 * 60 * 1000);
  const last7d = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

  // Total counts
  const [totalUsers] = await db.select({ count: count() }).from(users);
  const [totalConversations] = await db.select({ count: count() }).from(conversations);
  const [totalMessages] = await db.select({ count: count() }).from(messages);
  const [pendingReports] = await db
    .select({ count: count() })
    .from(reports)
    .where(eq(reports.status, 'pending'));

  // Last 24h activity
  const [newUsers24h] = await db
    .select({ count: count() })
    .from(users)
    .where(gte(users.createdAt, last24h));

  const [newConversations24h] = await db
    .select({ count: count() })
    .from(conversations)
    .where(gte(conversations.createdAt, last24h));

  const [newMessages24h] = await db
    .select({ count: count() })
    .from(messages)
    .where(gte(messages.createdAt, last24h));

  // Last 7 days activity
  const [newUsers7d] = await db
    .select({ count: count() })
    .from(users)
    .where(gte(users.createdAt, last7d));

  const [newConversations7d] = await db
    .select({ count: count() })
    .from(conversations)
    .where(gte(conversations.createdAt, last7d));

  return {
    totals: {
      users: totalUsers?.count ?? 0,
      conversations: totalConversations?.count ?? 0,
      messages: totalMessages?.count ?? 0,
      pendingReports: pendingReports?.count ?? 0,
    },
    last24h: {
      newUsers: newUsers24h?.count ?? 0,
      newConversations: newConversations24h?.count ?? 0,
      newMessages: newMessages24h?.count ?? 0,
    },
    last7d: {
      newUsers: newUsers7d?.count ?? 0,
      newConversations: newConversations7d?.count ?? 0,
    },
  };
}

// Reports management
export async function getReportsWithDetails(status?: string) {
  const baseQuery = db
    .select({
      id: reports.id,
      reason: reports.reason,
      description: reports.description,
      status: reports.status,
      createdAt: reports.createdAt,
      reviewNotes: reports.reviewNotes,
      messageId: reports.messageId,
      userId: reports.userId,
      conversationSnapshot: reports.conversationSnapshot,
    })
    .from(reports)
    .orderBy(desc(reports.createdAt));

  if (status) {
    return baseQuery.where(eq(reports.status, status));
  }
  return baseQuery;
}

export async function updateReport(
  id: string,
  data: { status: string; reviewedBy: string; reviewNotes?: string }
) {
  const [report] = await db
    .update(reports)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(reports.id, id))
    .returning();
  return report;
}
