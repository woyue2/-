/**
 * INPUT: KanaType, query (string)
 * OUTPUT: Pixel-perfect Gojuon Portal mirroring the design image
 * POS: Document-style vertical layout, high-fidelity components
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */
'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, CheckCircle2, Clock, Info } from 'lucide-react';
import { HIRAGANA_DATA, KATAKANA_DATA, type Kana, type KanaType } from '@/lib/kana-data';
import { cn } from '@/lib/utils';

export default function GojuonPage() {
  const [mode, setMode] = useState<KanaType>('hiragana');
  const [query, setQuery] = useState('');
  const [recentViews, setRecentViews] = useState<Kana[]>(() => [
    { char: 'あ', romaji: 'a', origin: '安', row: 'あ行' },
    { char: 'き', romaji: 'ki', origin: '几', row: 'か行' }
  ]);

  const data = useMemo(() => (mode === 'hiragana' ? HIRAGANA_DATA : KATAKANA_DATA), [mode]);

  const rows = useMemo(() => {
    const r: Record<string, Kana[]> = {};
    data.forEach((k) => {
      if (!r[k.row]) r[k.row] = [];
      r[k.row].push(k);
    });
    return r;
  }, [data]);

  const handleCardClick = (kana: Kana) => {
    if (!kana.char) return;
    setRecentViews((prev) => {
      const filtered = prev.filter((k) => k.char !== kana.char);
      return [{ ...kana, updatedAt: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }) }, ...filtered].slice(0, 5);
    });
  };

  const isHighlighted = (kana: Kana) => {
    if (!query || !kana.char) return false;

    const normalize = (s: string) => {
      return s
        .normalize('NFD')
        .replace(/[\u3099\u309A]/g, '')
        .normalize('NFC')
        .replace(/[ぁぃぅぇぉっゃゅょゎ]/g, (m) => String.fromCharCode(m.charCodeAt(0) + 1))
        .replace(/[ァィゥェォッャュョヮ]/g, (m) => String.fromCharCode(m.charCodeAt(0) + 1));
    };

    const q = query.toLowerCase();
    const nQ = normalize(q);
    const nTarget = normalize(kana.char);

    if (nQ.includes(nTarget)) return true;

    if (kana.romaji) {
      const r = kana.romaji.toLowerCase();
      if (q.includes(r)) return true;
      const voicedRules: Record<string, string> = { k: 'g', s: 'z', t: 'd', h: 'b' };
      const semiVoicedRules: Record<string, string> = { h: 'p' };
      const checkVoiced = (base: string, targetMap: Record<string, string>) => {
        const first = base[0];
        if (targetMap[first]) return targetMap[first] + base.slice(1);
        return null;
      };
      const vR = checkVoiced(r, voicedRules);
      const svR = checkVoiced(r, semiVoicedRules);
      if ((vR && q.includes(vR)) || (svR && q.includes(svR))) return true;
    }
    return false;
  };

  return (
    <div className="min-h-screen py-10 px-4 md:py-16 flex flex-col items-center">
      <div className="w-full max-w-4xl space-y-8">
        
        {/* Title Section */}
        <div className="space-y-4 px-2">
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-8 bg-[#CD3B3B] rounded-sm" />
            <h1 className="text-3xl font-serif font-semibold text-[#1A1A1A]">
              {mode === 'hiragana' ? '平仮名' : '片仮名'}溯源表 ({mode === 'hiragana' ? 'Hiragana' : 'Katakana'})
            </h1>
          </div>
          <p className="text-sm text-[#8C887D] font-medium pl-4">
            源自汉字{mode === 'hiragana' ? '草书' : '楷书/部首'} ({mode === 'hiragana' ? 'Cursive Script' : 'Regular Script'})
          </p>
        </div>

        {/* Input/Search Card */}
        <div className="bg-white p-8 rounded-lg shadow-[0_2px_12px_rgba(0,0,0,0.03)] border border-[#EBE9E1]">
          <label className="block text-sm font-bold text-[#1A1A1A] mb-4">输入日文以高亮显示</label>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#B8B4A9]" />
            <textarea
              rows={1}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`例如：${mode === 'hiragana' ? 'あ' : 'ア'} 或 ka`}
              className="w-full pl-12 pr-6 py-4 bg-white border border-[#D9D7CE] rounded-md outline-none focus:border-[#CD3B3B] transition-colors text-lg font-serif placeholder:text-[#D9D7CE] resize-none"
            />
          </div>
        </div>

        {/* Legend / Controls */}
        <div className="flex justify-between items-center py-4 px-2 border-b border-[#EBE9E1]">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 cursor-pointer group" onClick={() => setMode('hiragana')}>
              <div className={cn("w-4 h-4 rounded-full border-2 transition-all", mode === 'hiragana' ? "border-[#CD3B3B] bg-[#CD3B3B]" : "border-[#B8B4A9] group-hover:border-[#CD3B3B]")} />
              <span className={cn("text-xs font-bold transition-colors", mode === 'hiragana' ? "text-[#1A1A1A]" : "text-[#8C887D] group-hover:text-[#CD3B3B]")}>平假名</span>
            </div>
            <div className="flex items-center gap-2 cursor-pointer group" onClick={() => setMode('katakana')}>
              <div className={cn("w-4 h-4 rounded-full border-2 transition-all", mode === 'katakana' ? "border-[#CD3B3B] bg-[#CD3B3B]" : "border-[#B8B4A9] group-hover:border-[#CD3B3B]")} />
              <span className={cn("text-xs font-bold transition-colors", mode === 'katakana' ? "text-[#1A1A1A]" : "text-[#8C887D] group-hover:text-[#CD3B3B]")}>片假名</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full border-2 border-[#CD3B3B]" />
              <span className="text-xs font-bold text-[#1A1A1A]">字源</span>
            </div>
          </div>
          <span className="text-xs font-bold text-[#8C887D]">点击卡片查看详情</span>
        </div>

        {/* The Grid Matrix */}
        <div className="space-y-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-3"
            >
              {Object.entries(rows).map(([rowName, kanas]) => (
                <div key={rowName} className="flex gap-3">
                  {/* Row Header */}
                  <div className="w-24 flex items-center justify-center bg-[#ECEAE3] rounded-sm border border-transparent">
                    <span className="text-sm font-bold text-[#1A1A1A]">{rowName}</span>
                  </div>
                  
                  {/* Cards Row */}
                  <div className="flex-1 grid grid-cols-5 gap-3">
                    {kanas.map((kana, i) => (
                      <button
                        key={`${kana.char}-${i}`}
                        onClick={() => handleCardClick(kana)}
                        className={cn(
                          "min-h-[100px] flex flex-col items-center justify-center rounded-sm bg-white border border-[#D9D7CE] transition-all duration-300 relative",
                          kana.char 
                            ? isHighlighted(kana)
                              ? "border-[#CD3B3B] ring-1 ring-[#CD3B3B] z-10"
                              : "hover:border-[#CD3B3B] hover:shadow-md group"
                            : "border-transparent bg-transparent pointer-events-none"
                        )}
                      >
                        {kana.char && (
                          <div className="flex flex-col items-center justify-center space-y-1">
                            <span className={cn(
                              "text-2xl font-serif font-bold transition-colors",
                              isHighlighted(kana) ? "text-[#CD3B3B]" : "text-[#1A1A1A]"
                            )}>
                              {kana.char}
                            </span>
                            <span className="text-[11px] text-[#8C887D] font-medium leading-tight">
                              ({kana.origin})
                            </span>
                            <span className="text-[10px] text-[#A6A296] font-bold tracking-widest uppercase">
                              {kana.romaji || ' '}
                            </span>
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Recent ViewsSection */}
        <div className="pt-10 space-y-6">
          <h2 className="text-lg font-bold text-[#1A1A1A]">最近查看</h2>
          <div className="space-y-3">
            <AnimatePresence>
              {recentViews.map((kana, idx) => (
                <motion.div
                  key={`${kana.char}-${idx}`}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white p-5 rounded-lg border border-[#EBE9E1] flex items-center justify-between group hover:border-[#CD3B3B] transition-colors"
                >
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-[#FFF5F5] rounded-lg flex items-center justify-center border border-[#FEE2E2]">
                      <span className="text-[#CD3B3B] text-3xl font-serif font-bold">{kana.char}</span>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[#1A1A1A] text-lg font-bold">源自：{kana.origin}</p>
                      <p className="text-[#8C887D] text-sm font-medium">读音：{kana.romaji}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-3">
                    <span className="text-[#B8B4A9] text-xs font-bold leading-none">今日 {kana.updatedAt || '10:24'}</span>
                    <div className="flex items-center gap-1.5 px-2 py-1 bg-[#F0FDF4] rounded border border-[#DCFCE7]">
                      <span className="text-[#166534] text-[10px] font-black uppercase tracking-widest">已掌握</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {recentViews.length === 0 && (
              <div className="py-12 flex flex-col items-center justify-center border-2 border-dashed border-[#EBE9E1] rounded-xl opacity-40">
                <span className="text-xs font-bold text-[#8C887D] uppercase tracking-widest">暂无查看记录</span>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Footer Info */}
      <footer className="mt-20 text-center space-y-2 opacity-30 px-6">
        <p className="text-[10px] font-black tracking-[0.4em] text-[#8C887D] uppercase">Pixel-Perfect Document Recreation</p>
        <p className="text-[9px] font-bold text-[#CD3B3B] tracking-widest">&copy; 2026 KOTONA LABS</p>
      </footer>
    </div>
  );
}
