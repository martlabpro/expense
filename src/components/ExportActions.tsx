'use client';

import { Download, Share2 } from 'lucide-react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { format } from 'date-fns';

interface ExportActionsProps {
    transactions: any[];
}

export default function ExportActions({ transactions }: ExportActionsProps) {
    const generatePDF = (returnUrl = false) => {
        const doc = new jsPDF();

        doc.setFontSize(20);
        doc.text('Daily Expense Tracker Report', 14, 22);

        doc.setFontSize(11);
        doc.text(`Generated on: ${format(new Date(), 'MMM d, yyyy HH:mm')}`, 14, 30);

        const tableData = transactions.map((t) => [
            format(new Date(t.date), 'MMM d, yyyy'),
            t.description,
            t.category,
            t.type,
            `$${t.amount.toFixed(2)}`,
        ]);

        autoTable(doc, {
            startY: 40,
            head: [['Date', 'Description', 'Category', 'Type', 'Amount']],
            body: tableData,
        });

        if (returnUrl) {
            // Need a way to share the PDF on WhatsApp. WhatsApp web/app usually needs a link.
            // Since we are generating it client-side, we can't easily host it to get a URL just yet without a backend upload.
            // As a workaround, we can prompt the user to download it first or share a text summary.
            // Easiest is to generate a Data URI or Blob, but whatsapp share link only accepts text or public URLs.
            // The user requested "share that pdf on whatspp that is shown in pdf".
            // We'll create a text summary for WhatsApp as sharing a raw file without a server is tricky.
            return doc.output('bloburi');
        }

        doc.save('expense-report.pdf');
    };

    const handleShareWhatsApp = () => {
        // Generate text summary since attaching client-side files directly to WA link is not supported.
        const totalIncome = transactions.filter(t => t.type === 'INCOME').reduce((acc, t) => acc + t.amount, 0);
        const totalExpense = transactions.filter(t => t.type === 'EXPENSE').reduce((acc, t) => acc + t.amount, 0);
        const balance = totalIncome - totalExpense;

        const text = `*Daily Expense Tracker Report*\n\nGenerated on: ${format(new Date(), 'MMM d, yyyy')}\n\n*Total Balance:* $${balance.toFixed(2)}\n*Total Income:* $${totalIncome.toFixed(2)}\n*Total Expense:* $${totalExpense.toFixed(2)}\n\n(Download the app to view the full PDF report)`;

        const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
        window.open(url, '_blank');
    };

    return (
        <div className="flex gap-4">
            <button
                onClick={() => generatePDF()}
                className="flex p-3 items-center justify-center gap-2 flex-1 md:flex-none border border-gray-200 hover:bg-gray-50 text-gray-700 rounded-lg transition-colors font-medium shadow-sm bg-white"
                title="Download Report as PDF"
            >
                <Download className="h-4 w-4" />
                <span className="hidden sm:inline">Download PDF</span>
            </button>

            <button
                onClick={handleShareWhatsApp}
                className="flex p-3 items-center justify-center gap-2 flex-1 md:flex-none border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-lg transition-colors font-medium shadow-sm"
                title="Share Summary to WhatsApp"
            >
                <Share2 className="h-4 w-4" />
                <span className="hidden sm:inline">Share on WhatsApp</span>
            </button>
        </div>
    );
}
