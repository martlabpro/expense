import { db } from '@/db';
import { transactions } from '@/db/schema';
import { NextRequest, NextResponse } from 'next/server';
import { desc, gte, and, lte } from 'drizzle-orm';
import { startOfDay, startOfWeek, startOfMonth, endOfDay } from 'date-fns';

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const filter = searchParams.get('filter'); // 'today', 'week', 'month', or null

        let queryCondition = undefined;

        const now = new Date();

        if (filter === 'today') {
            queryCondition = and(gte(transactions.date, startOfDay(now)), lte(transactions.date, endOfDay(now)));
        } else if (filter === 'week') {
            queryCondition = gte(transactions.date, startOfWeek(now));
        } else if (filter === 'month') {
            queryCondition = gte(transactions.date, startOfMonth(now));
        }

        const data = await db.select().from(transactions).where(queryCondition).orderBy(desc(transactions.date));

        return NextResponse.json(data);
    } catch (error) {
        console.error('Error fetching transactions:', error);
        return NextResponse.json({ error: 'Failed to fetch transactions' }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { type, amount, category, description, date } = body;

        if (!type || !amount || !category || !description) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        const [newTransaction] = await db.insert(transactions).values({
            type,
            amount: parseFloat(amount),
            category,
            description,
            date: date ? new Date(date) : new Date(),
        }).returning();

        return NextResponse.json(newTransaction, { status: 201 });
    } catch (error) {
        console.error('Error creating transaction:', error);
        return NextResponse.json({ error: 'Failed to create transaction' }, { status: 500 });
    }
}
