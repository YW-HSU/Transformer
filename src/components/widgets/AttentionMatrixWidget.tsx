import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'

export default function AttentionMatrixWidget() {
  const [highlightRow, setHighlightRow] = useState<number | null>(null)
  const [matrixSize] = useState(6)

  const matrixData = useMemo(() => {
    const matrix: number[][] = []
    for (let i = 0; i < matrixSize; i++) {
      matrix[i] = []
      for (let j = 0; j < matrixSize; j++) {
        // Generate realistic attention pattern with diagonal dominance
        let value = i === j ? 0.5 : 0
        if (j < i) value = Math.random() * 0.25
        if (j > i - 3 && j < i) value = Math.random() * 0.3
        matrix[i][j] = value
      }
    }
    // Normalize each row
    return matrix.map(row => {
      const sum = row.reduce((a, b) => a + b, 0)
      return row.map(v => v / sum)
    })
  }, [matrixSize])

  const getColor = (value: number) => {
    return `rgba(99, 102, 241, ${value})`
  }

  return (
    <div className="my-8 p-6 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        🎮 互動演示：注意力矩陣熱力圖
      </h3>
      
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
        將滑鼠移到格子上查看具體的注意力權重值。點擊某一行（Query）可「鎖定」該位置，查看它對所有鍵（Key）的關注程度。
      </p>

      {/* Matrix */}
      <div className="flex justify-center mb-6">
        <div 
          className="grid gap-1"
          style={{ gridTemplateColumns: `repeat(${matrixSize}, 1fr)` }}
        >
          {matrixData.map((row, i) => (
            row.map((value, j) => (
              <motion.div
                key={`${i}-${j}`}
                className="w-12 h-12 sm:w-14 sm:h-14 rounded cursor-pointer flex items-center justify-center text-xs font-medium text-white relative"
                style={{ 
                  backgroundColor: getColor(value),
                  border: highlightRow === i && j === i ? '2px solid #f59e0b' : 'none'
                }}
                whileHover={{ scale: 1.1, zIndex: 10 }}
                onMouseEnter={() => setHighlightRow(i)}
                onClick={() => setHighlightRow(highlightRow === i ? null : i)}
              >
                {value.toFixed(2)}
                
                {/* Tooltip */}
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 hover:opacity-100 whitespace-nowrap z-20">
                  Q{i + 1} → K{j + 1}: {(value * 100).toFixed(1)}%
                </div>
              </motion.div>
            ))
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-4 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded" style={{ backgroundColor: 'rgba(99, 102, 241, 0.1)' }} />
          <span className="text-xs text-gray-500">低</span>
        </div>
        <div className="w-32 h-2 rounded" style={{ background: 'linear-gradient(to right, rgba(99, 102, 241, 0.1), rgba(99, 102, 241, 1))' }} />
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded" style={{ backgroundColor: 'rgba(99, 102, 241, 1)' }} />
          <span className="text-xs text-gray-500">高</span>
        </div>
      </div>

      {/* Row Labels */}
      <div className="flex justify-center gap-1 mb-2">
        {Array.from({ length: matrixSize }, (_, i) => (
          <div 
            key={i} 
            className={`w-12 h-6 sm:w-14 sm:h-6 flex items-center justify-center text-xs font-medium
              ${highlightRow === i ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-400'}`}
          >
            K{i + 1}
          </div>
        ))}
      </div>
      <div className="flex justify-center gap-1">
        {Array.from({ length: matrixSize }, (_, i) => (
          <div 
            key={i} 
            className="w-12 h-6 sm:w-14 sm:h-6 flex items-center justify-center text-xs font-medium text-gray-400"
          >
            Q{i + 1}
          </div>
        ))}
      </div>

      {/* Info */}
      <div className="mt-6 p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg">
        <div className="text-sm text-indigo-700 dark:text-indigo-300">
          <strong>說明：</strong> 
          注意力矩陣表示每個 Query 對所有 Key 的關注程度。對角線上的值較高，表示每個位置最關注自己的內容。
          這種模式稱為「局部性」，是 Transformer 學習位置關係的一種方式。
        </div>
      </div>
    </div>
  )
}
