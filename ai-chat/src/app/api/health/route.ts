import { db } from '@/lib/db';
import { sql } from 'drizzle-orm';

export async function GET() {
  const health = {
    database: false,
    llm: false,
  };

  // Check database connection
  try {
    await db.execute(sql`SELECT 1`);
    health.database = true;
  } catch (error) {
    console.error('Database health check failed:', error);
  }

  // Check LLM provider (just verify API key exists)
  try {
    health.llm = !!process.env.OPENAI_API_KEY;
  } catch {
    health.llm = false;
  }

  const allHealthy = health.database && health.llm;

  return Response.json(health, {
    status: allHealthy ? 200 : 503,
  });
}
