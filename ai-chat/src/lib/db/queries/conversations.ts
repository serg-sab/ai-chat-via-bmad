import { db } from '@/lib/db';
import { conversations, messages } from '@/lib/db/schema';
import { eq, desc, and, or, ilike, isNull } from 'drizzle-orm';
import type { Conversation, Message, NewConversation, NewMessage } from '@/lib/db/schema';

export async function createConversation(data: NewConversation): Promise<Conversation> {
  const [conversation] = await db.insert(conversations).values(data).returning();
  return conversation;
}

export async function getConversationById(id: string): Promise<Conversation | null> {
  const [conversation] = await db
    .select()
    .from(conversations)
    .where(and(eq(conversations.id, id), eq(conversations.isDeleted, false)));
  return conversation ?? null;
}

export async function getConversationsByUserId(userId: string): Promise<Conversation[]> {
  return db
    .select()
    .from(conversations)
    .where(and(eq(conversations.userId, userId), eq(conversations.isDeleted, false)))
    .orderBy(desc(conversations.updatedAt));
}

export async function updateConversation(
  id: string,
  data: Partial<Pick<Conversation, 'title' | 'model' | 'isDeleted' | 'deletedAt'>>
): Promise<Conversation | null> {
  const [conversation] = await db
    .update(conversations)
    .set({ ...data, updatedAt: new Date() })
    .where(eq(conversations.id, id))
    .returning();
  return conversation ?? null;
}

export async function deleteConversation(id: string): Promise<void> {
  await db
    .update(conversations)
    .set({ isDeleted: true, deletedAt: new Date(), updatedAt: new Date() })
    .where(eq(conversations.id, id));
}

export async function restoreConversation(id: string): Promise<Conversation | null> {
  const [conversation] = await db
    .update(conversations)
    .set({ isDeleted: false, deletedAt: null, updatedAt: new Date() })
    .where(eq(conversations.id, id))
    .returning();
  return conversation ?? null;
}

export async function searchConversations(
  userId: string,
  query: string
): Promise<Conversation[]> {
  const searchPattern = `%${query}%`;
  
  // Search in conversation titles
  const titleMatches = await db
    .select()
    .from(conversations)
    .where(
      and(
        eq(conversations.userId, userId),
        eq(conversations.isDeleted, false),
        ilike(conversations.title, searchPattern)
      )
    )
    .orderBy(desc(conversations.updatedAt));

  // Search in message content
  const messageMatches = await db
    .selectDistinct({ conversation: conversations })
    .from(conversations)
    .innerJoin(messages, eq(messages.conversationId, conversations.id))
    .where(
      and(
        eq(conversations.userId, userId),
        eq(conversations.isDeleted, false),
        ilike(messages.content, searchPattern)
      )
    )
    .orderBy(desc(conversations.updatedAt));

  // Combine and deduplicate results
  const allMatches = [...titleMatches, ...messageMatches.map((m) => m.conversation)];
  const uniqueIds = new Set<string>();
  return allMatches.filter((c) => {
    if (uniqueIds.has(c.id)) return false;
    uniqueIds.add(c.id);
    return true;
  });
}

// Message queries
export async function createMessage(data: NewMessage): Promise<Message> {
  const [message] = await db.insert(messages).values(data).returning();
  
  // Update conversation's updatedAt
  await db
    .update(conversations)
    .set({ updatedAt: new Date() })
    .where(eq(conversations.id, data.conversationId));
  
  return message;
}

export async function getMessagesByConversationId(conversationId: string): Promise<Message[]> {
  return db
    .select()
    .from(messages)
    .where(eq(messages.conversationId, conversationId))
    .orderBy(messages.createdAt);
}

export async function getConversationWithMessages(id: string) {
  const conversation = await getConversationById(id);
  if (!conversation) return null;
  
  const msgs = await getMessagesByConversationId(id);
  return { ...conversation, messages: msgs };
}
