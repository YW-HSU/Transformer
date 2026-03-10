import { useState, useMemo } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'

interface SoftmaxWidgetProps {
  initialValues?: number[]
}

export default function SoftmaxWidget({ initialValues = [2.0, 1.0, 0.5, -0.5] }: SoftmaxWidgetProps) {
  const [logits, setLogits] = useState<number[]>(initialValues)
  const [temperature, setTemperature] = useState(1.0)

  const softmaxData = useMemo(() => {
    const scaled = logits.map(l => l / temperature)
    const exps = scaled.map(l => Math.exp(l))
    const sum = exps.reduce((a, b) => a + b, 0)
    return logits.map((l, i) => ({
      name: `Token ${i + 1}`,
      value: exps[i] / sum,
      original: l
    }))
  }, [logits, temperature])

  const updateLogit = (index: number, value: number) => {
    const newLogits = [...logits]
    newLogits[index] = value
    setLogits(newLogits)
  }

  const colors = ['#6366f1', '#8b5cf6', '#06b6d4', '#10b981']

  return (
    <div className="my-8 p-6 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        🎮 互動演示：Softmax 溫度效應
      </h3>
      
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
        調整溫度參數，觀察概率分佈的變化。溫度越高，分佈越均勻；溫度越低，分佈越尖銳。
      </p>

      {/* Temperature Slider */}
      <div className="mb-8">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          溫度 (Temperature): {temperature.toFixed(1)}
        </label>
        <input
          type="range"
          min="0.1"
          max="5"
          step="0.1"
          value={temperature}
          onChange={(e) => setTemperature(parseFloat(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>0.1 (尖銳)</span>
          <span>5.0 (平滑)</span>
        </div>
      </div>

      {/* Logits Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {logits.map((logit, index) => (
          <div key={index}>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Token {index + 1} Logit: {logit.toFixed(1)}
            </label>
            <input
              type="range"
              min="-5"
              max="5"
              step="0.1"
              value={logit}
              onChange={(e) => updateLogit(index, parseFloat(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"
              style={{
                background: `linear-gradient(to right, ${colors[index]} ${((logit + 5) / 10) * 100}%, transparent 0)`
              }}
            />
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={softmaxData}>
            <XAxis 
              dataKey="name" 
              tick={{ fill: '#6b7280', fontSize: 12 }}
              axisLine={{ stroke: '#e5e7eb' }}
            />
            <YAxis 
              tick={{ fill: '#6b7280', fontSize: 12 }}
              axisLine={{ stroke: '#e5e7eb' }}
              domain={[0, 1]}
              tickFormatter={(value) => `${(value * 100).toFixed(0)}%`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1f2937',
                border: 'none',
                borderRadius: '8px',
                color: '#fff'
              }}
              formatter={(value: number) => [`${(value * 100).toFixed(1)}%`, 'Probability']}
            />
            <Bar dataKey="value" radius={[4, 4, 0, 0]}>
              {softmaxData.map((_, index) => (
                <Cell key={`cell-${index}`} fill={colors[index]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Sum Check */}
      <div className="mt-4 text-center text-sm text-gray-500 dark:text-gray-400">
        概率總和: <span className="font-semibold text-indigo-600 dark:text-indigo-400">
          {(softmaxData.reduce((sum, d) => sum + d.value, 0) * 100).toFixed(1)}%
        </span>
      </div>
    </div>
  )
}
