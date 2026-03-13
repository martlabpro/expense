'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';

interface TransactionFormProps {
    onAdd: () => void;
}

export default function TransactionForm({ onAdd }: TransactionFormProps) {
    const [type, setType] = useState('EXPENSE');
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState('');
    const [description, setDescription] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            await fetch('/api/transactions', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ type, amount, category, description }),
            });
            setAmount('');
            setCategory('');
            setDescription('');
            onAdd();
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-4">
            <h3 className="text-lg font-semibold text-gray-800 border-b pb-2">Add Transaction</h3>

            <div className="grid grid-cols-2 gap-4">
                <div className="flex bg-gray-100 p-1 rounded-lg">
                    <button
                        type="button"
                        className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${type === 'INCOME' ? 'bg-white shadow text-emerald-600' : 'text-gray-500'
                            }`}
                        onClick={() => setType('INCOME')}
                    >
                        Income
                    </button>
                    <button
                        type="button"
                        className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${type === 'EXPENSE' ? 'bg-white shadow text-rose-600' : 'text-gray-500'
                            }`}
                        onClick={() => setType('EXPENSE')}
                    >
                        Expense
                    </button>
                </div>

                <div>
                    <input
                        type="number"
                        step="0.01"
                        required
                        placeholder="Amount"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="w-full px-4 py-2 bg-white text-gray-900 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                    type="text"
                    required
                    placeholder="Category (e.g., Food, Salary)"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-2 bg-white text-gray-900 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                />
                <input
                    type="text"
                    required
                    placeholder="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full px-4 py-2 bg-white text-gray-900 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                />
            </div>

            <button
                type="submit"
                disabled={loading}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white py-3 rounded-lg font-medium transition-all flex items-center justify-center gap-2"
            >
                <Plus className="h-4 w-4" />
                {loading ? 'Adding...' : 'Add Transaction'}
            </button>
        </form>
    );
}
