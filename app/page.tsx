'use client';

import { useState } from 'react';
import { INITIAL_DATA, ReceiptData } from '@/lib/types';
import ReceiptForm from '@/components/ReceiptForm';
import PrintView from '@/components/PrintView';
import { Printer } from 'lucide-react';

export default function Home() {
  const [data, setData] = useState<ReceiptData>(INITIAL_DATA);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-100 font-[family-name:var(--font-geist-sans)]">
      {/* Screen View */}
      <main className="container mx-auto py-8 px-4 print:hidden">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Gestion de Réception Poisson</h1>
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold shadow-md transition-colors"
          >
            <Printer className="w-5 h-5" />
            Imprimer Reçu
          </button>
        </div>

        <ReceiptForm data={data} setData={setData} />
      </main>

      {/* Print View - Hidden by default, shown in print via CSS */}
      <PrintView data={data} />
    </div>
  );
}
