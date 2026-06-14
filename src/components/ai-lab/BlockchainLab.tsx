import React, { useState } from 'react';
import { Database, Plus, RefreshCw, AlertCircle, HelpCircle, ArrowRight } from 'lucide-react';

interface Block {
  id: number;
  from: string;
  to: string;
  amount: number;
  prevHash: string;
  hash: string;
}

const calculateSimpleHash = (id: number, from: string, to: string, amount: number, prevHash: string): string => {
  const content = `${id}${from}${to}${amount}${prevHash}`;
  let hashVal = 0;
  for (let i = 0; i < content.length; i++) {
    const char = content.charCodeAt(i);
    hashVal = ((hashVal << 5) - hashVal) + char;
    hashVal |= 0; // 32bit integer conversion
  }
  return Math.abs(hashVal).toString(16).toUpperCase().padStart(8, '0');
};

export const BlockchainLab: React.FC = () => {
  // Initial pre-populated blockchain
  const [blocks, setBlocks] = useState<Block[]>([
    {
      id: 1,
      from: 'System',
      to: 'Әсет',
      amount: 100,
      prevHash: '00000000',
      hash: calculateSimpleHash(1, 'System', 'Әсет', 100, '00000000'),
    },
    {
      id: 2,
      from: 'Әсет',
      to: 'Мәдина',
      amount: 40,
      prevHash: calculateSimpleHash(1, 'System', 'Әсет', 100, '00000000'),
      hash: calculateSimpleHash(2, 'Әсет', 'Мәдина', 40, calculateSimpleHash(1, 'System', 'Әсет', 100, '00000000')),
    }
  ]);

  // Form input fields
  const [formFrom, setFormFrom] = useState<string>('');
  const [formTo, setFormTo] = useState<string>('');
  const [formAmount, setFormAmount] = useState<number>(0);

  // Form submit to add new block
  const handleAddBlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formFrom || !formTo || formAmount <= 0) return;

    const lastBlock = blocks[blocks.length - 1];
    const prevHash = lastBlock ? lastBlock.hash : '00000000';
    const nextId = blocks.length + 1;
    const nextHash = calculateSimpleHash(nextId, formFrom, formTo, formAmount, prevHash);

    const newBlock: Block = {
      id: nextId,
      from: formFrom,
      to: formTo,
      amount: formAmount,
      prevHash,
      hash: nextHash
    };

    setBlocks([...blocks, newBlock]);
    setFormFrom('');
    setFormTo('');
    setFormAmount(0);
  };

  // Modify any block dynamically to showcase validation failure
  const handleModifyBlock = (index: number, field: 'from' | 'to' | 'amount', value: any) => {
    const updated = [...blocks];
    const target = { ...updated[index] };

    if (field === 'from') target.from = value;
    if (field === 'to') target.to = value;
    if (field === 'amount') target.amount = Number(value);

    updated[index] = target;

    // Recalculate from the modified index upwards
    for (let i = index; i < updated.length; i++) {
      const currentBlock = updated[i];
      const prevBlock = updated[i - 1];
      const prevHash = prevBlock ? prevBlock.hash : '00000000';

      currentBlock.prevHash = prevHash;
      currentBlock.hash = calculateSimpleHash(
        currentBlock.id,
        currentBlock.from,
        currentBlock.to,
        currentBlock.amount,
        prevHash
      );
      updated[i] = { ...currentBlock };
    }

    setBlocks(updated);
  };

  // Check if chain is broken starting from second block
  let isChainBroken = false;
  let brokenIndex = -1;

  for (let i = 1; i < blocks.length; i++) {
    const prevBlock = blocks[i - 1];
    const currentBlock = blocks[i];
    
    // Calculate what the previous hash should have been if it wasn't modified
    const expectedPrevHash = prevBlock.hash;
    if (currentBlock.prevHash !== expectedPrevHash) {
      isChainBroken = true;
      brokenIndex = i;
      break;
    }
  }

  const handleReset = () => {
    setBlocks([
      {
        id: 1,
        from: 'System',
        to: 'Әсет',
        amount: 100,
        prevHash: '00000000',
        hash: calculateSimpleHash(1, 'System', 'Әсет', 100, '00000000'),
      },
      {
        id: 2,
        from: 'Әсет',
        to: 'Мәдина',
        amount: 40,
        prevHash: calculateSimpleHash(1, 'System', 'Әсет', 100, '00000000'),
        hash: calculateSimpleHash(2, 'Әсет', 'Мәдина', 40, calculateSimpleHash(1, 'System', 'Әсет', 100, '00000000')),
      }
    ]);
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
            <Database size={20} />
          </div>
          <div>
            <h3 className="text-lg font-black text-slate-900">4. Blockchain зертханасы</h3>
            <p className="text-slate-500 text-xs font-semibold">Блоктар тізбегінің қалай байланысатынын және олардың қауіпсіздігін тексеріңіз.</p>
          </div>
        </div>

        <button
          onClick={handleReset}
          className="p-2 text-slate-400 hover:text-slate-950 hover:bg-slate-50 rounded-xl border border-slate-200 transition-colors flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider select-none"
        >
          <RefreshCw size={12} />
          Қалпына келтіру
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Input Form Column (1 part) */}
        <div className="lg:col-span-1 bg-slate-50 p-5 rounded-2xl border border-slate-100 flex flex-col justify-between">
          <form onSubmit={handleAddBlock} className="space-y-4">
            <span className="text-xs font-black uppercase tracking-wider text-slate-400">
              Жаңа транзакция енгізу
            </span>

            <div className="space-y-3">
              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5">Кімнен (From)</label>
                <input
                  type="text"
                  required
                  placeholder="Мәселен, Марат"
                  value={formFrom}
                  onChange={(e) => setFormFrom(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-300 transition-all text-xs font-semibold"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5">Кімге (To)</label>
                <input
                  type="text"
                  required
                  placeholder="Мәселен, Айдана"
                  value={formTo}
                  onChange={(e) => setFormTo(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-300 transition-all text-xs font-semibold"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5">Сома (Amount)</label>
                <input
                  type="number"
                  required
                  min="1"
                  placeholder="100"
                  value={formAmount || ''}
                  onChange={(e) => setFormAmount(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-300 transition-all text-xs font-semibold"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-black uppercase tracking-widest transition-all shadow-sm flex items-center justify-center gap-1.5 select-none"
            >
              <Plus size={14} />
              Блок қосу
            </button>
          </form>

          {isChainBroken && (
            <div className="mt-4 p-4 bg-red-50 text-red-700 border border-red-100 rounded-xl flex items-start gap-2.5 animate-pulse">
              <AlertCircle size={16} className="shrink-0 mt-0.5 animate-bounce" />
              <div className="space-y-1">
                <p className="text-xs font-black uppercase tracking-wider">Blockchain бұзылды!</p>
                <p className="text-[10px] font-semibold leading-relaxed">
                  Тізбектегі деректер рұқсатсыз өзгертілді. Блоктар арасындағы байланыс (Hash) үзілді!
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Blockchain Visualizer Column (3 parts) */}
        <div className="lg:col-span-3 flex flex-col justify-between space-y-4">
          <div className="flex gap-4 overflow-x-auto pb-4 pt-1 px-1 scrollbar-thin scrollbar-thumb-slate-200 max-w-full">
            {blocks.map((block, idx) => {
              const isBrokenHere = isChainBroken && idx >= brokenIndex;
              return (
                <div key={block.id} className="flex items-center shrink-0">
                  {/* Visual block card */}
                  <div className={`w-64 rounded-2xl border p-5 space-y-3.5 transition-all duration-300 bg-white ${
                    isBrokenHere 
                      ? 'border-red-400 shadow-lg shadow-red-50/50' 
                      : 'border-slate-200 hover:border-blue-300 shadow-sm'
                  }`}>
                    <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                      <span className="text-[11px] font-black text-slate-800 uppercase tracking-wider">Блок #{block.id}</span>
                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                        isBrokenHere 
                          ? 'bg-red-50 text-red-700 border border-red-100 animate-pulse'
                          : 'bg-green-50 text-green-700 border border-green-100'
                      }`}>
                        {isBrokenHere ? 'Жарамсыз' : 'Қауіпсіз'}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <div>
                        <label className="block text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Жіберуші (From):</label>
                        <input
                          type="text"
                          value={block.from}
                          onChange={(e) => handleModifyBlock(idx, 'from', e.target.value)}
                          className={`w-full px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border outline-none transition-all ${
                            isBrokenHere ? 'bg-red-50/50 border-red-200' : 'bg-slate-50 border-slate-200'
                          }`}
                        />
                      </div>

                      <div>
                        <label className="block text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Алушы (To):</label>
                        <input
                          type="text"
                          value={block.to}
                          onChange={(e) => handleModifyBlock(idx, 'to', e.target.value)}
                          className={`w-full px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border outline-none transition-all ${
                            isBrokenHere ? 'bg-red-50/50 border-red-200' : 'bg-slate-50 border-slate-200'
                          }`}
                        />
                      </div>

                      <div>
                        <label className="block text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Сома (Amount):</label>
                        <input
                          type="number"
                          value={block.amount || ''}
                          onChange={(e) => handleModifyBlock(idx, 'amount', e.target.value)}
                          className={`w-full px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border outline-none transition-all ${
                            isBrokenHere ? 'bg-red-50/50 border-red-200' : 'bg-slate-50 border-slate-200'
                          }`}
                        />
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-100 space-y-1.5 text-[10px] font-mono leading-none">
                      <div className="flex justify-between">
                        <span className="text-slate-400 select-none">PREV HASH:</span>
                        <span className="font-bold text-slate-600 truncate max-w-[120px]">{block.prevHash}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400 select-none">HASH:</span>
                        <span className={`font-black truncate max-w-[120px] ${isBrokenHere ? 'text-red-600' : 'text-blue-600'}`}>
                          {block.hash}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Connect arrow */}
                  {idx < blocks.length - 1 && (
                    <div className="mx-2 text-slate-300">
                      <ArrowRight size={18} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="p-4 bg-blue-50/50 border border-blue-100 rounded-xl flex gap-3 text-slate-600/90 text-xs leading-relaxed">
            <HelpCircle size={18} className="text-blue-600 shrink-0 mt-0.5" />
            <div>
              <strong className="text-blue-900 block font-bold mb-1">Мұғалім түсіндірмесі:</strong>
              Блокчейн жүйесінде әрбір блок өзінің алдындағы блоктың криптографиялық хэшін (Previous Hash) сақтайды. Тізбектегі кез келген блоктың ішкі деректерін өзгерту оның хэшін өзгертіп қана қоймай, одан кейінгі барлық блоктардың байланысын бірден бұзады. Дәл осы қасиет блокчейнді өзгермейтін, қауіпсіз әрі ашық етеді!
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
