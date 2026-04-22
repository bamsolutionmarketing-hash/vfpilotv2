'use client'

import React, { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, FileText, X, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react'
import Papa from 'papaparse'
import { motion, AnimatePresence } from 'framer-motion'
import { detectFormat, normalizeMT4Row, normalizeBinanceSpotRow, normalizeBinanceFuturesRow } from '@/lib/capital/import-normalization'

interface ImportZoneProps {
  onDataParsed: (data: any[], format: string, filename: string) => void
}

export default function ImportZone({ onDataParsed }: ImportZoneProps) {
  const [isParsing, setIsParsing] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [file, setFile] = useState<File | null>(null)

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const selectedFile = acceptedFiles[0]
    if (!selectedFile) return

    if (!selectedFile.name.endsWith('.csv')) {
      setError('Chỉ hỗ trợ định dạng file .csv')
      return
    }

    setFile(selectedFile)
    setError(null)
    parseFile(selectedFile)
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/csv': ['.csv']
    },
    multiple: false
  })

  const parseFile = (file: File) => {
    setIsParsing(true)
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const headers = results.meta.fields || []
        const format = detectFormat(headers)
        
        if (format === 'UNKNOWN') {
          setError('Không nhận dạng được định dạng file. Vui lòng kiểm tra lại.')
          setIsParsing(false)
          return
        }

        let normalizedData: any[] = []
        if (format === 'MT4') {
          normalizedData = results.data.map(normalizeMT4Row).filter(Boolean)
        } else if (format === 'BINANCE_SPOT') {
          normalizedData = results.data.map(normalizeBinanceSpotRow).filter(Boolean)
        } else if (format === 'BINANCE_FUTURES') {
          normalizedData = results.data.map(normalizeBinanceFuturesRow).filter(Boolean)
        }

        if (normalizedData.length === 0) {
          setError('Không tìm thấy dữ liệu hợp lệ trong file.')
          setIsParsing(false)
          return
        }

        onDataParsed(normalizedData, format, file.name)
        setIsParsing(false)
      },
      error: (err) => {
        setError(`Lỗi khi đọc file: ${err.message}`)
        setIsParsing(false)
      }
    })
  }

  const clearFile = () => {
    setFile(null)
    setError(null)
  }

  return (
    <div className="space-y-6">
      {!file ? (
        <div 
          {...getRootProps()} 
          className={`
            relative cursor-pointer rounded-[2.5rem] border-2 border-dashed transition-all p-16 text-center
            ${isDragActive ? 'border-emerald-500 bg-emerald-50/50 scale-[0.99]' : 'border-slate-200 bg-white hover:border-emerald-300 hover:bg-slate-50/50'}
          `}
        >
          <input {...getInputProps()} />
          <div className="flex flex-col items-center gap-6">
            <div className="w-20 h-20 rounded-3xl bg-emerald-50 flex items-center justify-center text-emerald-500 shadow-sm">
              <Upload size={32} />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-black text-slate-900 tracking-tight">Kéo thả file CSV vào đây</h3>
              <p className="text-slate-500 font-medium">Hoặc click để chọn file từ máy tính (Tối đa 10MB)</p>
            </div>
            <div className="flex gap-3 pt-4">
              <span className="px-4 py-2 rounded-xl bg-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-widest border border-slate-200">MT4 / MT5</span>
              <span className="px-4 py-2 rounded-xl bg-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-widest border border-slate-200">Binance</span>
            </div>
          </div>
        </div>
      ) : (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white border border-slate-100 rounded-[2.5rem] p-8 shadow-sm relative overflow-hidden"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-slate-900 text-white flex items-center justify-center">
                <FileText size={24} />
              </div>
              <div>
                <h4 className="font-black text-slate-900 leading-tight">{file.name}</h4>
                <p className="text-slate-400 text-xs font-medium uppercase tracking-widest">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
            </div>
            <button 
              onClick={clearFile}
              className="p-3 rounded-2xl hover:bg-red-50 text-slate-300 hover:text-red-500 transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          <AnimatePresence>
            {isParsing && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mt-6 p-6 rounded-3xl bg-slate-50 border border-slate-100 flex items-center gap-4 text-slate-600 font-bold"
              >
                <Loader2 size={20} className="animate-spin text-emerald-500" />
                Đang xử lý dữ liệu...
              </motion.div>
            )}

            {error && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-6 p-6 rounded-3xl bg-red-50 border border-red-100 flex items-center gap-4 text-red-600 font-bold"
              >
                <AlertCircle size={20} />
                {error}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  )
}
