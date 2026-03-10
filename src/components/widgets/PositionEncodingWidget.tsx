import { useState, useMemo } from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts'

export default function PositionEncodingWidget() {
  const [dimension, setDimension] = useState(0)
  const [maxPosition, setMaxPosition] = useState(50)

  const data = useMemo(() => {
    const result = []
    const dModel = 64
    for (let pos = 0; pos < maxPosition; pos++) {
      const divTerm = Math.exp(-Math.log(10000) * (2 * dimension) / dModel)
      result.push({
        position: pos,
        sin: Math.sin(pos * divTerm),
        cos: Math.cos(pos * divTerm)
      })
    }
    return result
  }, [dimension, maxPosition])

  return (
    <div className="my-8 p-6 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        🎮 互動演示：正弦位置編碼波形
      </h3>
      
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
        調整維度索引，觀察不同頻率的正弦/餘弦波形。每個維度使用不同的頻率來編碼位置信息。
      </p>

      {/* Controls */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            維度索引 (i): {dimension}
          </label>
          <input
            type="range"
            min="0"
            max="31"
            step="1"
            value={dimension}
            onChange={(e) => setDimension(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
          />
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>0 (高頻)</span>
            <span>31 (低頻)</span>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            位置範圍: {maxPosition}
          </label>
          <input
            type="range"
            min="10"
            max="100"
            step="5"
            value={maxPosition}
            onChange={(e) => setMaxPosition(parseInt(e.target.value))}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
          />
        </div>
      </div>

      {/* Chart */}
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis 
              dataKey="position" 
              tick={{ fill: '#6b7280', fontSize: 12 }}
              axisLine={{ stroke: '#e5e7eb' }}
              label={{ value: 'Position', position: 'bottom', fill: '#6b7280' }}
            />
            <YAxis 
              tick={{ fill: '#6b7280', fontSize: 12 }}
              axisLine={{ stroke: '#e5e7eb' }}
              domain={[-1.2, 1.2]}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1f2937',
                border: 'none',
                borderRadius: '8px',
                color: '#fff'
              }}
              formatter={(value: number) => [value.toFixed(3), '']}
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="sin" 
              stroke="#6366f1" 
              strokeWidth={2}
              dot={false}
              name="sin(pos / 10000^(2i/d))"
            />
            <Line 
              type="monotone" 
              dataKey="cos" 
              stroke="#06b6d4" 
              strokeWidth={2}
              dot={false}
              name="cos(pos / 10000^(2i/d))"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Formula Display */}
      <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
        <div className="text-center text-gray-600 dark:text-gray-400">
          <span className="font-mono">
            PE<sub>(pos, {dimension * 2})</sub> = sin(pos / 10000<sup>{(2 * dimension) / 64}</sup>)
          </span>
          <span className="mx-2">|</span>
          <span className="font-mono">
            PE<sub>(pos, {dimension * 2 + 1})</sub> = cos(pos / 10000<sup>{(2 * dimension) / 64}</sup>)
          </span>
        </div>
      </div>
    </div>
  )
}
