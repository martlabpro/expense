'use client';

import { useEffect, useState } from 'react';
import Dashboard from '@/components/Dashboard';
import TransactionForm from '@/components/TransactionForm';
import TransactionList from '@/components/TransactionList';
import ExportActions from '@/components/ExportActions';

export default function Home() {
  const [transactions, setTransactions] = useState<any[]>([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      const url = filter !== 'all' ? `/api/transactions?filter=${filter}` : `/api/transactions`;
      const res = await fetch(url);
      const data = await res.json();
      setTransactions(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Failed to fetch transactions', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, [filter]);

  const handleDelete = async (id: string) => {
    try {
      await fetch(`/api/transactions/${id}`, { method: 'DELETE' });
      fetchTransactions();
    } catch (error) {
      console.error('Failed to delete transaction', error);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans">
      <div className="max-w-5xl mx-auto space-y-6">

        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Expense Tracker</h1>
            <p className="text-slate-500 mt-1">Manage your daily transactions effortlessly.</p>
          </div>
          <ExportActions transactions={transactions} />
        </header>

        {loading && transactions.length === 0 ? (
          <div className="flex justify-center py-20">
            <div className="animate-pulse flex flex-col items-center">
              <div className="h-12 w-12 bg-gray-200 rounded-full mb-4"></div>
              <div className="h-4 w-24 bg-gray-200 rounded"></div>
            </div>
          </div>
        ) : (
          <>
            <Dashboard transactions={transactions} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1">
                <TransactionForm onAdd={fetchTransactions} />
              </div>
              <div className="lg:col-span-2 mt-0">
                <TransactionList
                  transactions={transactions}
                  onDelete={handleDelete}
                  filter={filter}
                  setFilter={setFilter}
                />
              </div>
            </div>
          </>
        )}

      </div>
    </main>
  );
}
