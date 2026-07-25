import { useEffect } from 'react'
import { motion } from 'framer-motion'

interface PackTearAnimationProps {
  onDone: () => void
}

export default function PackTearAnimation({ onDone }: PackTearAnimationProps) {
  useEffect(() => {
    const timer = setTimeout(onDone, 700)
    return () => clearTimeout(timer)
  }, [onDone])

  return (
    <div className="relative flex h-80 w-52 items-center justify-center">
      <motion.div
        className="absolute inset-0 rounded-2xl bg-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.9, 0] }}
        transition={{ duration: 0.5, times: [0, 0.15, 1] }}
      />
      <motion.div
        className="absolute h-80 w-26 rounded-l-2xl border-4 border-yellow-400/80"
        style={{
          left: 0,
          background: 'linear-gradient(160deg, #1e3a8a 0%, #1e1b4b 45%, #4c1d95 100%)',
        }}
        initial={{ x: 0, rotate: 0, opacity: 1 }}
        animate={{ x: -140, rotate: -25, opacity: 0 }}
        transition={{ duration: 0.6, ease: 'easeIn' }}
      />
      <motion.div
        className="absolute h-80 w-26 rounded-r-2xl border-4 border-yellow-400/80"
        style={{
          right: 0,
          background: 'linear-gradient(160deg, #1e3a8a 0%, #1e1b4b 45%, #4c1d95 100%)',
        }}
        initial={{ x: 0, rotate: 0, opacity: 1 }}
        animate={{ x: 140, rotate: 25, opacity: 0 }}
        transition={{ duration: 0.6, ease: 'easeIn' }}
      />
      {Array.from({ length: 10 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute h-2 w-2 rounded-full bg-yellow-300"
          initial={{ x: 0, y: 0, opacity: 1 }}
          animate={{
            x: Math.cos((i / 10) * Math.PI * 2) * 160,
            y: Math.sin((i / 10) * Math.PI * 2) * 160,
            opacity: 0,
          }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        />
      ))}
    </div>
  )
}
