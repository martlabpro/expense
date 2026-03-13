'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowDownCircle, ArrowUpCircle, Wallet } from 'lucide-react';

interface DashboardProps {
    transactions: any[];
}

export default function Dashboard({ transactions }: DashboardProps) {
    const totalIncome = transactions
        .filter((t) => t.type === 'INCOME')
        .reduce((acc, t) => acc + t.amount, 0);

    const totalExpense = transactions
        .filter((t) => t.type === 'EXPENSE')
        .reduce((acc, t) => acc + t.amount, 0);

    const balance = totalIncome - totalExpense;

    return (
        <div className="grid gap-4 md:grid-cols-3 mb-8">
            <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-lg border-0">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Total Balance</CardTitle>
                    <Wallet className="h-4 w-4 opacity-75" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">${balance.toFixed(2)}</div>
                </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white shadow-lg border-0">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Total Income</CardTitle>
                    <ArrowUpCircle className="h-4 w-4 opacity-75" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">${totalIncome.toFixed(2)}</div>
                </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-rose-500 to-rose-600 text-white shadow-lg border-0">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
                    <ArrowDownCircle className="h-4 w-4 opacity-75" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">${totalExpense.toFixed(2)}</div>
                </CardContent>
            </Card>
        </div>
    );
}
