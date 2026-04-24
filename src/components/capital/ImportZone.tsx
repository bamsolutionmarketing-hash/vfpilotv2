'use client'

import React, { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, FileText, X, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react'
import Papa from 'papaparse'
import * as XLSX from 'xlsx'
import { motion, AnimatePresence } from 'framer-motion'
import { detectFormat, normalizeMT4Row, normalizeMT5Row, normalizeBinanceSpotRow, normalizeBinanceFuturesRow } from '@/lib/capital/import-normalization'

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

    const isExcel = selectedFile.name.endsWith('.xlsx') || selectedFile.name.endsWith('.xls')
    const isCsv = selectedFile.name.endsWith('.csv')

    if (!isCsv && !isExcel) {
      setError('Chỉ hỗ trợ định dạng file .csv, .xlsx, .xls')
      return
    }

    setFile(selectedFile)
    setError(null)
    parseFile(selectedFile)
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/csv': ['.csv'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'application/vnd.ms-excel': ['.xls']
    },
    multiple: false
  })

  const parseFile = async (file: File) => {
    setIsParsing(true)
    
    try {
      if (file.name.endsWith('.csv')) {
        // Handle CSV with PapaParse
        Papa.parse(file, {
          header: true,
          skipEmptyLines: true,
          complete: (results) => {
            processParsedData(results.data, results.meta.fields || [], file.name)
          },
          error: (err) => {
            setError(`Lỗi khi đọc file CSV: ${err.message}`)
            setIsParsing(false)
          }
        })
      } else {
        // Handle Excel with XLSX
        const reader = new FileReader()
        reader.onload = (e) => {
          const data = new Uint8Array(e.target?.result as ArrayBuffer)
          const workbook = XLSX.read(data, { type: 'array' })
          const firstSheetName = workbook.SheetNames[0]
          const worksheet = workbook.Sheets[firstSheetName]
          
          // Convert to JSON with headers
          const jsonData = XLSX.utils.sheet_to_json(worksheet, { defval: '' })
          
          if (jsonData.length > 0) {
            const headers = Object.keys(jsonData[0] as object)
            processParsedData(jsonData, headers, file.name)
          } else {
            setError('File Excel không có dữ liệu.')
            setIsParsing(false)
          }
        }
        reader.onerror = () => {
          setError('Lỗi khi đọc file Excel.')
          setIsParsing(false)
        }
        reader.readAsArrayBuffer(file)
      }
    } catch (err: any) {
      setError(`Lỗi hệ thống: ${err.message}`)
      setIsParsing(false)
    }
  }

  const processParsedData = (data: any[], headers: string[], filename: string) => {
    const format = detectFormat(headers)
    
    if (format === 'UNKNOWN') {
      setError('Không nhận dạng được định dạng file. Vui lòng kiểm tra lại.')
      setIsParsing(false)
      return
    }

    let normalizedData: any[] = []
    if (format === 'MT4') {
      normalizedData = data.map(normalizeMT4Row).filter(Boolean)
    } else if (format === 'MT5') {
      normalizedData = data.map(normalizeMT5Row).filter(Boolean)
    } else if (format === 'BINANCE_SPOT') {
      normalizedData = data.map(normalizeBinanceSpotRow).filter(Boolean)
    } else if (format === 'BINANCE_FUTURES') {
      normalizedData = data.map(normalizeBinanceFuturesRow).filter(Boolean)
    }

    if (normalizedData.length === 0) {
      setError('Không tìm thấy dữ liệu giao dịch hợp lệ. Vui lòng kiểm tra file xuất từ MetaTrader hoặc Binance.')
      setIsParsing(false)
      return
    }

    onDataParsed(normalizedData, format, filename)
    setIsParsing(false)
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
