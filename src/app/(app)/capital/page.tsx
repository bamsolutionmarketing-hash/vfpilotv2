'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Wallet, History, Upload, TrendingUp, BarChart3, ArrowUpRight, ArrowDownLeft, ShieldCheck, CheckCircle2, AlertCircle } from 'lucide-react'
import ImportZone from '@/components/capital/ImportZone'
import ImportPreview from '@/components/capital/ImportPreview'
import { importTradesAction } from '@/app/actions/import-trades'

type Tab = 'overview' | 'transactions' | 'import'

export default function CapitalPage() {
  const [activeTab, setActiveTab] = useState<Tab>('import')
  const [importData, setImportData] = useState<any[] | null>(null)
  const [importFormat, setImportFormat] = useState<string>('')
  const [importFilename, setImportFilename] = useState<string>('')
  const [isImporting, setIsImporting] = useState(false)
  const [importResult, setImportResult] = useState<any | null>(null)

  const handleDataParsed = (data: any[], format: string, filename: string) => {
    setImportData(data)
    setImportFormat(format)
    setImportFilename(filename)
    setImportResult(null)
  }

  const handleConfirmImport = async () => {
    if (!importData) return
    setIsImporting(true)
    
    const result = await importTradesAction(importData, importFormat, importFilename)
    setImportResult(result)
    setIsImporting(false)
    
    if (result.success) {
      setImportData(null)
    }
  }

  return (
    <div className="min-h-screen bg-[#fafafa] p-6 lg:p-10 space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 text-[10px] font-black uppercase tracking-widest border border-emerald-100">
            <Wallet size={12} /> Capital Management
          </div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Quản lý Vốn & Tài sản</h1>
        </div>

        <div className="flex bg-white p-1 rounded-2xl border border-slate-100 shadow-sm">
          {[
            { id: 'overview', label: 'Tổng quan', icon: BarChart3 },
            { id: 'transactions', label: 'Giao dịch', icon: History },
            { id: 'import', label: 'Import CSV', icon: Upload },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as Tab)}
              className={`
                flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all
                ${activeTab === tab.id ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/20' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'}
              `}
            >
              <tab.icon size={16} />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'import' && (
          <motion.div
            key="import-tab"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            {/* Import Information Card */}
            <div className="bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden shadow-2xl">
              <div className="absolute right-0 top-0 p-12 opacity-[0.05]">
                <Upload size={200} />
              </div>
              <div className="relative z-10 max-w-2xl space-y-6">
                <h2 className="text-3xl font-black tracking-tight">Nhập lịch sử giao dịch từ bên thứ 3</h2>
                <p className="text-slate-400 font-medium leading-relaxed">
                  VFPilot hỗ trợ import trực tiếp từ file CSV xuất ra từ MT4, MT5 hoặc Binance. 
                  Dữ liệu sau khi import sẽ được tự động đồng bộ vào Nhật ký và tính toán lại hiệu suất giao dịch của bạn.
                </p>
                <div className="flex gap-6 pt-4">
                  <div className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-emerald-400">
                    <ShieldCheck size={18} /> Tự động lọc trùng
                  </div>
                  <div className="flex items-center gap-3 text-xs font-black uppercase tracking-widest text-emerald-400">
                    <CheckCircle2 size={18} /> Hỗ trợ MT4/MT5/Binance
                  </div>
                </div>
              </div>
            </div>

            {importResult && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`p-8 rounded-[2.5rem] border flex items-center gap-6 shadow-sm ${
                  importResult.success ? 'bg-emerald-50 border-emerald-100 text-emerald-900' : 'bg-red-50 border-red-100 text-red-900'
                }`}
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 ${
                  importResult.success ? 'bg-emerald-500 text-white' : 'bg-red-500 text-white'
                }`}>
                  {importResult.success ? <CheckCircle2 size={32} /> : <AlertCircle size={32} />}
                </div>
                <div className="flex-1">
                  <h4 className="text-xl font-black leading-tight">
                    {importResult.success ? 'Import thành công!' : 'Import thất bại'}
                  </h4>
                  <p className="font-medium opacity-80">
                    {importResult.success 
                      ? `Đã nhập thành công ${importResult.imported} bản ghi. Bỏ qua ${importResult.skipped} bản ghi trùng lặp.`
                      : importResult.error}
                  </p>
                </div>
                {importResult.success && (
                  <div className="text-right">
                    <div className="text-[10px] font-black uppercase tracking-widest opacity-60">Tổng PnL đã nạp</div>
                    <div className="text-2xl font-black">{(importResult.total_pnl >= 0 ? '+' : '') + importResult.total_pnl.toFixed(2)}</div>
                  </div>
                )}
              </motion.div>
            )}

            {!importData ? (
              <ImportZone onDataParsed={handleDataParsed} />
            ) : (
              <ImportPreview 
                data={importData} 
                format={importFormat} 
                onConfirm={handleConfirmImport}
                onCancel={() => setImportData(null)}
                isImporting={isImporting}
              />
            )}
          </motion.div>
        )}

        {activeTab === 'overview' && (
          <motion.div
            key="overview-tab"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex items-center justify-center h-64 bg-white rounded-[3rem] border border-slate-100 text-slate-400 font-black uppercase tracking-widest"
          >
            Overview Component Placeholder
          </motion.div>
        )}

        {activeTab === 'transactions' && (
          <motion.div
            key="transactions-tab"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex items-center justify-center h-64 bg-white rounded-[3rem] border border-slate-100 text-slate-400 font-black uppercase tracking-widest"
          >
            Transactions Component Placeholder
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
