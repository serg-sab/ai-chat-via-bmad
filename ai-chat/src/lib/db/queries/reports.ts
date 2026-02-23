import { db } from '@/lib/db';
import { reports, messages, conversations } from '@/lib/db/schema';
import { eq, desc } from 'drizzle-orm';
import type { Report, NewReport } from '@/lib/db/schema';

export async function createReport(data: NewReport): Promise<Report> {
  const [report] = await db.insert(reports).values(data).returning();
  return report;
}

export async function getReportById(id: string): Promise<Report | null> {
  const [report] = await db
    .select()
    .from(reports)
    .where(eq(reports.id, id));
  return report ?? null;
}

export async function getReportsByStatus(status: string): Promise<Report[]> {
  return db
    .select()
    .from(reports)
    .where(eq(reports.status, status))
    .orderBy(desc(reports.createdAt));
}

export async function getAllReports(): Promise<Report[]> {
  return db
    .select()
    .from(reports)
    .orderBy(desc(reports.createdAt));
}

export async function updateReportStatus(
  id: string,
  status: string,
  reviewedBy?: string,
  reviewNotes?: string
): Promise<Report | null> {
  const [report] = await db
    .update(reports)
    .set({ 
      status, 
      reviewedBy, 
      reviewNotes,
      updatedAt: new Date() 
    })
    .where(eq(reports.id, id))
    .returning();
  return report ?? null;
}

export async function getConversationSnapshot(messageId: string) {
  // Get the message
  const [message] = await db
    .select()
    .from(messages)
    .where(eq(messages.id, messageId));
  
  if (!message) return null;

  // Get the conversation
  const [conversation] = await db
    .select()
    .from(conversations)
    .where(eq(conversations.id, message.conversationId));

  // Get all messages in the conversation
  const allMessages = await db
    .select()
    .from(messages)
    .where(eq(messages.conversationId, message.conversationId))
    .orderBy(messages.createdAt);

  return {
    conversation,
    messages: allMessages,
    reportedMessageId: messageId,
  };
}
