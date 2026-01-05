import React from 'react';
import { ReceiptData } from '@/lib/types';


interface PrintViewProps {
    data: ReceiptData;
}

export default function PrintView({ data }: PrintViewProps) {
    return (
        <div className="hidden print:block w-full max-w-[210mm] mx-auto p-8 bg-white text-black">
            {/* Header */}
            <div className="flex justify-between items-start mb-6 border-b-2 border-black pb-4">
                <div className="text-sm">
                    <p>RECEPCION POISSON FRAIS/CONGELE - DONES POUR DPTO.ACHATS-UNITE SOSASU</p>
                </div>
                <div className="text-right">
                    <h1 className="text-4xl font-bold underline">SOSASU</h1>
                </div>
            </div>

            <div className="flex justify-between items-center mb-6">
                <div className="text-6xl font-bold">{data.pageNumber}</div>
                <div className="border border-black p-2 w-32 text-center">
                    <div className="text-xs mb-1">Prix :</div>
                    <div className="text-2xl font-bold text-blue-800 handwritten">{data.price} DH</div>
                </div>
            </div>

            {/* Main Table */}
            <div className="border-2 border-black">
                {/* Row 1: Unit + Title */}
                <div className="grid grid-cols-[150px_1fr_100px] border-b border-black">
                    <div className="bg-gray-200 p-2 font-bold border-r border-black flex items-center">UNITÉ</div>
                    <div className="p-2 text-center font-bold text-xl uppercase tracking-wider flex items-center justify-center">
                        CONSERVAS SOSASU
                    </div>
                    <div className="p-1 text-xs border-l border-black">
                        <div>PROC-1</div>
                        <div>Rev.1</div>
                    </div>
                </div>

                {/* Row 2: Date */}
                <div className="grid grid-cols-[150px_1fr] border-b border-black h-10">
                    <div className="bg-gray-200 p-2 font-bold border-r border-black flex items-center">DATE DE RECEPTION</div>
                    <div className="p-2 font-mono text-lg text-center font-bold flex items-center justify-center">
                        {data.receptionDate.split('-').reverse().join('-')}
                    </div>
                </div>

                {/* Row 3: Lote */}
                <div className="grid grid-cols-[150px_1fr] border-b border-black h-10">
                    <div className="bg-gray-200 p-2 font-bold border-r border-black flex items-center">LOTE</div>
                    <div className="p-2 font-mono text-xl text-center font-bold flex items-center justify-center">
                        {data.lote}
                    </div>
                </div>

                {/* Row 4: Fournisseur */}
                <div className="grid grid-cols-[150px_1fr] border-b border-black h-10">
                    <div className="bg-gray-200 p-2 font-bold border-r border-black flex items-center">FOURNISSEUR</div>
                    <div className="p-2 text-lg text-center font-bold uppercase flex items-center justify-center">
                        {data.supplier}
                    </div>
                </div>

                {/* Row 5: Origine */}
                <div className="grid grid-cols-[150px_1fr] border-b border-black h-10">
                    <div className="bg-gray-200 p-2 font-bold border-r border-black flex items-center">ORIGINE</div>
                    <div className="p-2 text-lg text-center font-bold uppercase flex items-center justify-center">
                        {data.origin}
                    </div>
                </div>

                {/* Row 6: Espece */}
                <div className="grid grid-cols-[150px_1fr] border-b border-black">
                    <div className="bg-gray-200 p-2 font-bold border-r border-black flex items-center">ESPÈCE</div>
                    <div className="grid grid-cols-2">
                        <div className="border-r border-black p-2 flex items-center justify-between">
                            <span>ANCHOIS</span>
                            <div className={`w-6 h-6 border border-black rounded-full ${data.species.includes('ANCHOIS') ? 'bg-black' : ''}`}></div>
                        </div>
                        <div className="p-2 flex items-center justify-between">
                            <span>SARDINE</span>
                            <div className={`w-6 h-6 border border-black rounded-full ${data.species.includes('SARDINE') ? 'bg-black' : ''}`}></div>
                        </div>
                    </div>
                </div>

                {/* Row 7: Type Poisson */}
                <div className="grid grid-cols-[150px_1fr] border-b border-black">
                    <div className="bg-gray-200 p-2 font-bold border-r border-black flex items-center">TYPE POISSON</div>
                    <div className="grid grid-cols-3">
                        <div className="border-r border-black p-2 flex items-center justify-between">
                            <span className="text-sm">FRAIS</span>
                            <div className={`w-5 h-5 border border-black rounded-full ${data.fishType === 'Frais' ? 'bg-black' : ''}`}></div>
                        </div>
                        <div className="border-r border-black p-2 flex items-center justify-between">
                            <span className="text-sm">CONGELÉ</span>
                            <div className={`w-5 h-5 border border-black rounded-full ${data.fishType === 'Congelé' ? 'bg-black' : ''}`}></div>
                        </div>
                        <div className="p-2 flex items-center justify-between">
                            <span className="text-sm">SALÉS</span>
                            <div className={`w-5 h-5 border border-black rounded-full ${data.fishType === 'Salés' ? 'bg-black' : ''}`}></div>
                        </div>
                    </div>
                </div>

                {/* Row 8: Utilisation */}
                <div className="grid grid-cols-[150px_1fr] border-b border-black">
                    <div className="bg-gray-200 p-2 font-bold border-r border-black flex items-center">UTILISATION</div>
                    <div className="grid grid-cols-4">
                        <div className="border-r border-black p-2 flex items-center justify-between">
                            <span className="text-xs">SALAISON</span>
                            {/* Only showing label if space permits, simplified for print */}
                            <div className={`w-4 h-4 border border-black rounded-full ${data.usage === 'Salaison' ? 'bg-black' : ''}`}></div>
                        </div>
                        <div className="border-r border-black p-2 flex items-center justify-between">
                            <span className="text-xs">VINAGRE</span>
                            <div className={`w-4 h-4 border border-black rounded-full ${data.usage === 'Vinagre' ? 'bg-black' : ''}`}></div>
                        </div>
                        <div className="border-r border-black p-2 flex items-center justify-between">
                            <span className="text-xs">MARIPOSA</span>
                            <div className={`w-4 h-4 border border-black rounded-full ${data.usage === 'Mariposa' ? 'bg-black' : ''}`}></div>
                        </div>
                        <div className="p-2 flex items-center justify-between">
                            <span className="text-xs">CONGELATION</span>
                            <div className={`w-4 h-4 border border-black rounded-full ${data.usage === 'Congélation' ? 'bg-black' : ''}`}></div>
                        </div>
                    </div>
                </div>

                {/* Row 9: Transport */}
                <div className="grid grid-cols-[150px_1fr] border-b border-black h-12">
                    <div className="bg-gray-200 p-2 font-bold border-r border-black flex items-center">MOYEN TRANSPORT</div>
                    <div className="p-2 text-xl text-center flex items-center justify-center">
                        {data.transportType}
                    </div>
                </div>

                {/* Row 10: Matricule */}
                <div className="grid grid-cols-[150px_1fr] border-b border-black h-12">
                    <div className="bg-gray-200 p-2 font-bold border-r border-black flex items-center">MATRICULE</div>
                    <div className="p-2 text-xl text-center font-bold uppercase flex items-center justify-center">
                        {data.matricule}
                    </div>
                </div>

                {/* Row 11: Total Caisses */}
                <div className="grid grid-cols-[150px_1fr] border-b border-black h-10">
                    <div className="bg-gray-200 p-2 font-bold border-r border-black flex items-center">TOTAL DES CAISSES</div>
                    <div className="p-2 text-xl text-center font-bold flex items-center justify-center">
                        {data.totalCases}
                    </div>
                </div>

                {/* Row 12: Poids Net per Caisse */}
                <div className="grid grid-cols-[150px_1fr] border-b border-black h-10">
                    <div className="bg-gray-200 p-2 font-bold border-r border-black flex items-center leading-tight text-xs">POIDS NET PAR CAISSE(KG)</div>
                    <div className="p-2 text-xl text-center font-bold flex items-center justify-center">
                        {data.netWeightPerCase} KG
                    </div>
                </div>

                {/* Row 13: Poids Total */}
                <div className="grid grid-cols-[150px_1fr] h-12">
                    <div className="bg-gray-200 p-2 font-bold border-r border-black flex items-center">POIDS NET TOTAL (KG)</div>
                    <div className="p-2 text-2xl text-center font-bold flex items-center justify-center">
                        {new Intl.NumberFormat('fr-FR').format(data.totalNetWeight)} KG
                    </div>
                </div>

            </div>

            {/* Footer Table: Calibre & KG */}
            <div className="mt-0 border-l-2 border-r-2 border-b-2 border-black grid grid-cols-[150px_1fr_1fr]">
                {/* Headers */}
                <div className="border-r border-black p-1 text-center font-bold bg-gray-200 border-b border-black">CALIBRE</div>
                <div className="border-r border-black p-1 text-center font-bold bg-gray-200 border-b border-black">KG PAR 10 CAISSE</div>
                <div className="p-1 text-center font-bold bg-gray-200 border-b border-black">AUTRES ESPÈCES (KG)</div>

                {/* Rows */}
                {/* We will render 5 rows to match the look, filling from data */}
                {Array.from({ length: 5 }).map((_, i) => (
                    <React.Fragment key={i}>
                        <div className="border-r border-black border-b border-black p-2 text-center text-xl font-bold h-10 flex items-center justify-center">
                            {data.calibreList[i]?.value || ''}
                        </div>
                        <div className="border-r border-black border-b border-black p-2 text-center text-xl font-bold h-10 flex items-center justify-center">
                            {data.kgList[i]?.value || ''}
                        </div>
                        {/* The Others column is one big cell spanning rows, but in grid it's hard to span dynamic rows easily without subgrid. 
                     We can just make the first cell contain the value and others empty, or use a different layout.
                     Image shows a single big area. Let's use rowSpan on the first cell if we were using <table>.
                     With grid, we can just put content in first cell and empty in others, or absolute positioning.
                     Better yet: Just render the content in the first row's 3rd column with a rowSpan equivalent? 
                     Tailwind grid doesn't do rowSpan easily in a loop unless we flatten.
                     Simple approach: Grid is flat. 
                  */}
                        <div className={`border-b border-black p-2 text-center text-lg font-bold flex items-center justify-center ${i === 0 ? '' : ''}`}>
                            {i === 0 ? data.otherSpecies : ''}
                        </div>
                    </React.Fragment>
                ))}
            </div>

            <div className='mt-8 border-2 border-black p-4 w-1/2 ml-auto'>
                <div className='font-bold mb-8'>RESP. RECEPTION :</div>
            </div>

        </div>
    );
}
