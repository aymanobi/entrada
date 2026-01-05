import React, { useEffect } from 'react';
import { ReceiptData, Unit, Species, FishType, Usage } from '@/lib/types';
import { generateLote } from '@/lib/utils';
import { Plus, Trash2 } from 'lucide-react';

interface ReceiptFormProps {
    data: ReceiptData;
    setData: (data: ReceiptData) => void;
}

export default function ReceiptForm({ data, setData }: ReceiptFormProps) {

    // Calculate total weight whenever relevant fields change
    useEffect(() => {
        const calculated = data.totalCases * data.netWeightPerCase;
        // Only update if it's different to avoid loops, though strict equality handles simple nums
        if (calculated !== data.totalNetWeight) {
            // We generally want to auto-calc, but user might want to edit. 
            // Logic: Auto-update if the user hasn't manually overriden? 
            // For simplicity: Update it, user can edit it, but if they change inputs it overwrites.
            setData({ ...data, totalNetWeight: calculated });
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [data.totalCases, data.netWeightPerCase]);

    // Auto-generate LOTE
    useEffect(() => {
        const newItem = generateLote(data.receptionDate, data.loteCounter);
        if (newItem !== data.lote) {
            setData({ ...data, lote: newItem });
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [data.receptionDate, data.loteCounter]);

    const handleChange = (field: keyof ReceiptData, value: any) => {
        setData({ ...data, [field]: value });
    };

    const toggleUnit = (unit: Unit) => {
        const newUnits = data.units.includes(unit)
            ? data.units.filter(u => u !== unit)
            : [...data.units, unit];
        handleChange('units', newUnits);
    };

    const toggleSpecies = (specie: Species) => {
        const newSpecies = data.species.includes(specie)
            ? data.species.filter(s => s !== specie)
            : [...data.species, specie];
        handleChange('species', newSpecies);
    };

    const updateList = (listName: 'calibreList' | 'kgList', index: number, value: string) => {
        const newList = [...data[listName]];
        newList[index] = { ...newList[index], value };
        handleChange(listName, newList);
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Saisie de Réception</h2>

            {/* Section 1: Header */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Unités</label>
                        <div className="flex gap-4">
                            {(['SOSASU', 'ITALIA', 'ZETA'] as Unit[]).map((u) => (
                                <label key={u} className="flex items-center gap-2 cursor-pointer text-gray-700">
                                    <input
                                        type="checkbox"
                                        checked={data.units.includes(u)}
                                        onChange={() => toggleUnit(u)}
                                        className="w-4 h-4 text-gray-700 rounded border-gray-300 focus:ring-blue-500"
                                    />
                                    <span>{u}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Page Num</label>
                            <input
                                type="number"
                                value={data.pageNumber}
                                onChange={(e) => handleChange('pageNumber', e.target.value)}
                                className="text-gray-700 mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Prix (DH)</label>
                            <input
                                type="number"
                                value={data.price}
                                onChange={(e) => handleChange('price', e.target.value)}
                                className="text-gray-700 mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                            />
                        </div>
                    </div>
                </div>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Date de Réception</label>
                        <input
                            type="date"
                            value={data.receptionDate}
                            onChange={(e) => handleChange('receptionDate', e.target.value)}
                            className="text-gray-700 mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                        />
                    </div>

                    <div className="flex gap-4 items-end">
                        <div className="flex-1">
                            <label className="block text-sm font-medium text-gray-700">LOTE Généré</label>
                            <input
                                type="text"
                                value={data.lote}
                                readOnly
                                className="mt-1 block w-full bg-gray-100 rounded-md border-gray-300 border p-2 font-mono text-gray-500 cursor-not-allowed"
                            />
                        </div>
                        <div className="w-24">
                            <label className="block text-sm font-medium text-gray-700">Compteur</label>
                            <input
                                type="number"
                                min="1"
                                value={data.loteCounter}
                                onChange={(e) => handleChange('loteCounter', parseInt(e.target.value) || 1)}
                                className="text-gray-700 mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                            />
                        </div>
                    </div>
                </div>
            </div>

            <hr className="my-6 border-gray-200" />

            {/* Section 2: Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Fournisseur</label>
                    <input
                        type="text"
                        value={data.supplier}
                        onChange={(e) => handleChange('supplier', e.target.value)}
                        className="text-gray-700 mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2 uppercase"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Origine (Ville)</label>
                    <input
                        type="text"
                        value={data.origin}
                        onChange={(e) => handleChange('origin', e.target.value)}
                        className="text-gray-700 mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2 uppercase"
                    />
                </div>
            </div>

            {/* Section 3: Categories */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6 bg-gray-50 p-4 rounded-md">
                <div>
                    <label className="block text-sm font-bold text-gray-900 mb-2">Espèce</label>
                    <div className="space-y-2">
                        {(['ANCHOIS', 'SARDINE'] as Species[]).map(s => (
                            <label key={s} className="flex items-center gap-2 cursor-pointer text-gray-700">
                                <input
                                    type="checkbox"
                                    checked={data.species.includes(s)}
                                    onChange={() => toggleSpecies(s)}
                                    className="text-gray-700 w-4 h-4 rounded border-gray-300"
                                />
                                <span>{s}</span>
                            </label>
                        ))}
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-bold text-gray-900 mb-2">Type Poisson</label>
                    <div className="space-y-2">
                        {(['Frais', 'Congelé', 'Salés'] as FishType[]).map(t => (
                            <label key={t} className="flex items-center gap-2 cursor-pointer text-gray-700">
                                <input
                                    type="radio"
                                    name="fishType"
                                    checked={data.fishType === t}
                                    onChange={() => handleChange('fishType', t)}
                                    className="w-4 h-4 text-blue-600 border-gray-300"
                                />
                                <span>{t}</span>
                            </label>
                        ))}
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-bold text-gray-900 mb-2">Utilisation</label>
                    <div className="space-y-2">
                        {(['Salaison', 'Vinagre', 'Mariposa', 'Congélation'] as Usage[]).map(u => (
                            <label key={u} className="flex items-center gap-2 cursor-pointer text-gray-700">
                                <input
                                    type="radio"
                                    name="usage"
                                    checked={data.usage === u}
                                    onChange={() => handleChange('usage', u)}
                                    className="w-4 h-4 text-blue-600 border-gray-300"
                                />
                                <span>{u}</span>
                            </label>
                        ))}
                    </div>
                </div>
            </div>

            {/* Section 4: Transport */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700">Moyen de Transport</label>
                    <input
                        type="text"
                        value={data.transportType}
                        onChange={(e) => handleChange('transportType', e.target.value)}
                        className="text-gray-700 mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">Matricule</label>
                    <input
                        type="text"
                        value={data.matricule}
                        onChange={(e) => handleChange('matricule', e.target.value)}
                        className="text-gray-700 mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2 uppercase"
                        placeholder="1234-A-24"
                    />
                </div>
            </div>

            {/* Section 5: Quantities */}
            <h3 className="text-lg font-bold mb-4 text-gray-700">Quantités</h3>
            <div className="overflow-x-auto mb-6">
                <table className="min-w-full divide-y divide-gray-200 border">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Caisses</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Poids Net / Caisse</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Poids Total Net</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200 text-gray-700">
                        <tr>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <input
                                    type="number"
                                    value={data.totalCases}
                                    onChange={(e) => handleChange('totalCases', parseFloat(e.target.value) || 0)}
                                    className="w-full border p-1 rounded"
                                />
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <input
                                    type="number"
                                    step="0.1"
                                    value={data.netWeightPerCase}
                                    onChange={(e) => handleChange('netWeightPerCase', parseFloat(e.target.value) || 0)}
                                    className="w-full border p-1 rounded"
                                />
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                                <input
                                    type="number"
                                    step="0.1"
                                    value={data.totalNetWeight}
                                    onChange={(e) => handleChange('totalNetWeight', parseFloat(e.target.value) || 0)}
                                    className="w-full border p-1 rounded bg-yellow-50 font-bold" // Highlight it's editable result
                                />
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            {/* Section 6: Lists */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6 text-gray-700">
                <div>
                    <h4 className="font-bold mb-2">Calibre (Max 5)</h4>
                    {data.calibreList.map((item, i) => (
                        <div key={item.id} className="mb-2">
                            <input
                                type="number"
                                placeholder={`Calibre ${i + 1}`}
                                value={item.value}
                                onChange={(e) => updateList('calibreList', i, e.target.value)}
                                className="w-full border p-2 rounded"
                            />
                        </div>
                    ))}
                </div>
                <div>
                    <h4 className="font-bold mb-2">KG par 10 Caisse</h4>
                    {data.kgList.map((item, i) => (
                        <div key={item.id} className="mb-2">
                            <input
                                type="number"
                                placeholder={`Valeur ${i + 1}`}
                                value={item.value}
                                onChange={(e) => updateList('kgList', i, e.target.value)}
                                className="w-full border p-2 rounded"
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* Footer */}
            <div>
                <label className="block text-sm font-medium text-gray-700">Autres Espèces</label>
                <textarea
                    rows={3}
                    value={data.otherSpecies}
                    onChange={(e) => handleChange('otherSpecies', e.target.value)}
                    className="text-gray-700 mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 border p-2"
                />
            </div>

        </div>
    );
}
