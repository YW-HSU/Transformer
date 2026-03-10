import { X, BookOpen, Home, Zap, Network, Layers, Activity, Cpu, Settings, GraduationCap, Microscope, Rocket, Code } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import type { Chapter } from '../content/chapters'

interface SidebarProps {
  isOpen: boolean
  setIsOpen: (open: boolean) => void
  activeChapter: string
  onNavigate: (slug: string) => void
  chapters: Chapter[]
}

const chapterIcons: Record<number, React.ElementType> = {
  0: Home,
  1: Zap,
  2: Network,
  3: Layers,
  4: Activity,
  5: Cpu,
  6: Settings,
  7: GraduationCap,
  8: Microscope,
  9: Code,
  10: BookOpen,
  11: Rocket
}

export default function Sidebar({ isOpen, setIsOpen, activeChapter, onNavigate, chapters }: SidebarProps) {
  const displayChapters = chapters.filter(c => c.number > 0)

  return (
    <>
      {/* Mobile Close Button */}
      <AnimatePresence>
        {isOpen && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-30 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          x: isOpen ? 0 : '-100%'
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className={`
          fixed top-16 left-0 bottom-0 w-64 z-40
          bg-white dark:bg-gray-900
          border-r border-gray-200 dark:border-gray-700
          overflow-y-auto
          transform lg:translate-x-0
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Mobile Header */}
        <div className="lg:hidden flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <span className="font-semibold text-gray-900 dark:text-white">目錄</span>
          <button
            onClick={() => setIsOpen(false)}
            className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-4">
          {/* Hero Link */}
          <button
            onClick={() => onNavigate('hero')}
            className={`
              w-full flex items-center gap-3 px-3 py-2 rounded-lg mb-4
              transition-colors text-left
              ${activeChapter === 'hero' 
                ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400' 
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
              }
            `}
          >
            <Home className="w-5 h-5" />
            <span className="font-medium">概述</span>
          </button>

          {/* Divider */}
          <div className="h-px bg-gray-200 dark:bg-gray-700 my-4" />

          {/* Chapter Links */}
          <div className="space-y-1">
            {displayChapters.map((chapter) => {
              const Icon = chapterIcons[chapter.number] || BookOpen
              const isActive = activeChapter === chapter.slug

              return (
                <button
                  key={chapter.id}
                  onClick={() => onNavigate(chapter.slug)}
                  className={`
                    w-full flex items-center gap-3 px-3 py-2.5 rounded-lg
                    transition-all duration-200 text-left group
                    ${isActive
                      ? 'bg-gradient-to-r from-indigo-500/10 to-cyan-500/10 text-indigo-600 dark:text-indigo-400 border-l-2 border-indigo-500'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
                    }
                  `}
                >
                  <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-indigo-500' : 'group-hover:text-indigo-500'}`} />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">
                      {chapter.number}. {chapter.title.split('：')[0]}
                    </div>
                  </div>
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="w-1.5 h-1.5 rounded-full bg-indigo-500"
                    />
                  )}
                </button>
              )
            })}
          </div>
        </nav>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 dark:border-gray-700">
          <div className="text-xs text-gray-500 dark:text-gray-400">
            Transformer Atlas v1.0
          </div>
        </div>
      </motion.aside>
    </>
  )
}
