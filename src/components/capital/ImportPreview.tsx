'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Check, Info, TrendingUp, TrendingDown, ArrowRight, Table as TableIcon, Loader2 } from 'lucide-react'

interface ImportPreviewProps {
  data: any[]
  format: string
  onConfirm: () => void
  onCancel: () => void
  isImporting: boolean
}

export default function ImportPreview({ data, format, onConfirm, onCancel, isImporting }: ImportPreviewProps) {
  const previewData = data.slice(0, 20)
  const totalPnl = data.reduce((acc, curr) => acc + (curr.realized_pnl || 0), 0)

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-4">
          <div className="flex items-center gap-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
            <Info size={14} className="text-blue-500" /> Định dạng nhận diện
          </div>
          <div className="text-2xl font-black text-slate-900">{format}</div>
        </div>
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-4">
          <div className="flex items-center gap-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
            <Check size={14} className="text-emerald-500" /> Tổng bản ghi
          </div>
          <div className="text-2xl font-black text-slate-900">{data.length} dòng</div>
        </div>
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-4">
          <div className="flex items-center gap-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
            {totalPnl >= 0 ? <TrendingUp size={14} className="text-emerald-500" /> : <TrendingDown size={14} className="text-red-500" />}
            Ước tính PnL
          </div>
          <div className={`text-2xl font-black ${totalPnl >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>
            {totalPnl >= 0 ? '+' : ''}{totalPnl.toFixed(2)}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[3rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-50 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-slate-400 shadow-sm">
              <TableIcon size={20} />
            </div>
            <div>
              <h4 className="font-black text-slate-900">Dữ liệu Preview</h4>
              <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">Hiển thị 20 dòng đầu tiên</p>
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/30">
                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Thời gian</th>
                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Cặp tiền</th>
                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Loại</th>
                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-slate-400 text-right">Khối lượng</th>
                <th className="p-6 text-[10px] font-black uppercase tracking-widest text-slate-400 text-right">PnL</th>
              </tr>
            </thead>
            <tbody className="text-sm font-bold text-slate-600">
              {previewData.map((row, i) => (
                <tr key={i} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                  <td className="p-6 text-xs text-slate-400">
                    {new Date(row.opened_at || row.date).toLocaleString()}
                  </td>
                  <td className="p-6 font-black text-slate-900">{row.symbol}</td>
                  <td className="p-6">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                      (row.direction === 'LONG' || row.type === 'BUY' || row.type === 'DEPOSIT') 
                      ? 'bg-emerald-50 text-emerald-600' 
                      : 'bg-red-50 text-red-600'
                    }`}>
                      {row.direction || row.type}
                    </span>
                  </td>
                  <td className="p-6 text-right font-mono">{row.quantity || row.amount}</td>
                  <td className={`p-6 text-right font-mono ${
                    (row.realized_pnl || 0) >= 0 ? 'text-emerald-500' : 'text-red-500'
                  }`}>
                    {row.realized_pnl ? (row.realized_pnl > 0 ? '+' : '') + row.realized_pnl.toFixed(2) : '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex items-center justify-end gap-6 pt-6">
        <button 
          onClick={onCancel}
          disabled={isImporting}
          className="px-8 py-4 rounded-2xl text-sm font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-all disabled:opacity-50"
        >
          Hủy bỏ
        </button>
        <button 
          onClick={onConfirm}
          disabled={isImporting}
          className="px-10 py-4 bg-emerald-500 text-white font-black text-sm uppercase tracking-[0.2em] rounded-2xl transition-all shadow-xl shadow-emerald-500/20 flex items-center gap-3 disabled:opacity-50"
        >
          {isImporting ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Đang Import...
            </>
          ) : (
            <>
              Xác nhận Import <ArrowRight size={18} />
            </>
          )}
        </button>
      </div>
    </motion.div>
  )
}
