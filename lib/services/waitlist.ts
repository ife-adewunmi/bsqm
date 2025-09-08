import { eq } from 'drizzle-orm';
import { db } from '@/lib/db';
import { waitlist, type InsertWaitlist, type SelectWaitlist } from '@/lib/db/schema';

export class WaitlistService {
  static async create(data: InsertWaitlist): Promise<SelectWaitlist> {
    const [result] = await db
      .insert(waitlist)
      .values({
        ...data,
        createdAt: new Date(),
        updatedAt: new Date()
      })
      .returning();
    
    return result;
  }

  static async getByEmail(email: string): Promise<SelectWaitlist | undefined> {
    const [result] = await db
      .select()
      .from(waitlist)
      .where(eq(waitlist.email, email))
      .limit(1);
    
    return result;
  }

  static async getAll(): Promise<SelectWaitlist[]> {
    return await db.select().from(waitlist);
  }

  static async getById(id: number): Promise<SelectWaitlist | undefined> {
    const [result] = await db
      .select()
      .from(waitlist)
      .where(eq(waitlist.id, id))
      .limit(1);
    
    return result;
  }

  static async update(id: number, data: Partial<InsertWaitlist>): Promise<SelectWaitlist | undefined> {
    const [result] = await db
      .update(waitlist)
      .set({
        ...data,
        updatedAt: new Date()
      })
      .where(eq(waitlist.id, id))
      .returning();
    
    return result;
  }

  static async delete(id: number): Promise<boolean> {
    const result = await db
      .delete(waitlist)
      .where(eq(waitlist.id, id));
    
    return result.rowCount > 0;
  }
}
