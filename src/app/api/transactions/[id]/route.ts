import { db } from '@/db';
import { transactions } from '@/db/schema';
import { NextRequest, NextResponse } from 'next/server';
import { eq } from 'drizzle-orm';

export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        await db.delete(transactions).where(eq(transactions.id, id));
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Error deleting transaction:', error);
        return NextResponse.json({ error: 'Failed to delete transaction' }, { status: 500 });
    }
}

export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const body = await request.json();
        const { type, amount, category, description, date } = body;

        const [updated] = await db.update(transactions)
            .set({
                type,
                amount: parseFloat(amount),
                category,
                description,
                date: date ? new Date(date) : undefined,
            })
            .where(eq(transactions.id, id))
            .returning();

        return NextResponse.json(updated);
    } catch (error) {
        console.error('Error updating transaction:', error);
        return NextResponse.json({ error: 'Failed to update transaction' }, { status: 500 });
    }
}
