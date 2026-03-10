import { motion } from 'framer-motion'
import type { Chapter } from '../content/chapters'

interface ChapterContentProps {
  chapter: Chapter
}

export default function ChapterContent({ chapter }: ChapterContentProps) {
  return (
    <motion.article
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
    >
      {/* Chapter Header */}
      <header className="mb-12">
        <div className="flex items-center gap-4 mb-4">
          <span className="px-4 py-2 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-sm font-medium">
            第 {chapter.number} 章
          </span>
        </div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          {chapter.title}
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400">
          {chapter.description}
        </p>
      </header>

      {/* Chapter Content */}
      <div className="prose prose-lg dark:prose-invert max-w-none">
        {chapter.content}
      </div>

      {/* Navigation */}
      <footer className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-700">
        <div className="flex justify-between">
          {chapter.number > 1 && (
            <a
              href={`#${['attention-mechanism', 'multi-head-attention', 'positional-encoding', 'feedforward-network', 'normalization', 'encoder-decoder', 'training-strategies', 'efficient-implementation', 'pretraining-finetuning', 'evaluation-interpretability', 'frontier-research'][chapter.number - 2]}`}
              className="text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              ← 第 {chapter.number - 1} 章
            </a>
          )}
          <div />
          {chapter.number < 12 && (
            <a
              href={`#${['attention-mechanism', 'multi-head-attention', 'positional-encoding', 'feedforward-network', 'normalization', 'encoder-decoder', 'training-strategies', 'efficient-implementation', 'pretraining-finetuning', 'evaluation-interpretability', 'frontier-research', 'mini-gpt'][chapter.number]}`}
              className="text-indigo-600 dark:text-indigo-400 hover:underline"
            >
              第 {chapter.number + 1} 章 →
            </a>
          )}
        </div>
      </footer>
    </motion.article>
  )
}
