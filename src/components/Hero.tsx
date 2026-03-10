import { motion } from 'framer-motion'
import { ArrowRight, BookOpen, Code, Zap, Sparkles, GitBranch, TrendingUp, Layers } from 'lucide-react'

export default function Hero() {
  const features = [
    { icon: BookOpen, title: '12 深度章節', desc: '從數學原理到實現' },
    { icon: Code, title: '50+ 代碼示例', desc: 'PyTorch 完整實現' },
    { icon: Zap, title: '互動式演示', desc: '動手理解概念' },
    { icon: Sparkles, title: '數學公式', desc: 'KaTeX 精準渲染' },
  ]

  const chapters = [
    { num: '01', title: '注意機制', desc: '從直覺到數學' },
    { num: '02', title: '多頭注意力', desc: '信息論視角' },
    { num: '03', title: '位置編碼', desc: '絕對與相對' },
    { num: '04', title: '前饋網絡', desc: '激活函數' },
    { num: '05', title: '歸一化', desc: 'LN 與 Pre-LN' },
    { num: '06', title: '編碼器/解碼器', desc: '架構解析' },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 25px 25px, rgba(99, 102, 241, 0.15) 2px, transparent 0)`,
            backgroundSize: '50px 50px'
          }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-center mb-8"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-sm font-medium">
              <Sparkles className="w-4 h-4" />
              互動式深度學習指南
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold text-center mb-6"
          >
            <span className="bg-gradient-to-r from-indigo-600 via-purple-500 to-cyan-500 bg-clip-text text-transparent">
              Transformer
            </span>
            <br />
            <span className="text-4xl sm:text-5xl lg:text-6xl">深度解析</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl sm:text-2xl text-center text-gray-600 dark:text-gray-300 mb-12 max-w-3xl mx-auto"
          >
            從數學原理到工業實現
            <br />
            <span className="text-lg text-gray-500 dark:text-gray-400">
              涵蓋理論、代碼、歷史與未來發展
            </span>
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a
              href="#attention-mechanism"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition-all hover:scale-105"
            >
              開始學習
              <ArrowRight className="w-5 h-5" />
            </a>
            <a
              href="https://github.com/YW-HSU/Transformer"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl border-2 border-gray-300 dark:border-gray-600 hover:border-indigo-500 text-gray-700 dark:text-gray-300 font-semibold transition-all"
            >
              <GitBranch className="w-5 h-5" />
              查看 GitHub
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap justify-center gap-8 mt-16"
          >
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-3 text-gray-600 dark:text-gray-400">
                <div className="w-10 h-10 rounded-lg bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">
                  <feature.icon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                </div>
                <div>
                  <div className="font-semibold text-gray-900 dark:text-white">{feature.title}</div>
                  <div className="text-sm">{feature.desc}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="currentColor" className="text-white dark:text-gray-900" />
          </svg>
        </div>
      </section>

      {/* Chapter Preview */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              完整的學習路徑
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              12 個深度章節，從基礎概念到前沿研究，幫助您全面掌握 Transformer 架構
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {chapters.map((chapter, index) => (
              <motion.a
                key={index}
                href={`#${['attention-mechanism', 'multi-head-attention', 'positional-encoding', 'feedforward-network', 'normalization', 'encoder-decoder'][index]}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group p-6 rounded-2xl border border-gray-200 dark:border-gray-700 hover:border-indigo-500 dark:hover:border-indigo-500 transition-all hover:shadow-xl hover:shadow-indigo-500/10"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-white font-bold text-lg group-hover:scale-110 transition-transform">
                    {chapter.num}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                      {chapter.title}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {chapter.desc}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex items-center text-indigo-600 dark:text-indigo-400 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  開始學習 <ArrowRight className="w-4 h-4 ml-1" />
                </div>
              </motion.a>
            ))}
          </div>

          {/* More Chapters Link */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <a
              href="#training-strategies"
              className="inline-flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-medium hover:underline"
            >
              查看更多章節 <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
                為什麼選擇 Transformer Atlas？
              </h2>
              <div className="space-y-6">
                {[
                  { icon: TrendingUp, title: '數學優先', desc: '深入理解每個公式背後的數學動機' },
                  { icon: Layers, title: '代碼實踐', desc: '完整的 PyTorch 實現，可直接運行' },
                  { icon: Zap, title: '互動學習', desc: '動手實踐，加深理解' },
                ].map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-indigo-600 to-cyan-500 rounded-2xl p-8 text-white"
            >
              <div className="text-6xl font-bold mb-2">12</div>
              <div className="text-xl mb-6">深度章節</div>
              <div className="grid grid-cols-2 gap-4">
                {['數學原理', '代碼實現', '歷史發展', '前沿研究'].map((item, index) => (
                  <div key={index} className="bg-white/10 rounded-lg p-3 text-center">
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              準備好開始了嗎？
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              點擊下方按鈕，開始您的 Transformer 學習之旅
            </p>
            <a
              href="#attention-mechanism"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition-all hover:scale-105"
            >
              <BookOpen className="w-5 h-5" />
              開始學習
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
