import { motion } from 'framer-motion'

/* Плейсхолдер аватара с инициалами «АЗ» (фото отсутствует) */
export function Avatar({ size = 120 }: { size?: number }) {
  return (
    <motion.div
      whileHover={{ scale: 1.04 }}
      className="relative flex items-center justify-center overflow-hidden rounded-full border-[var(--border)] bg-[var(--surface)] shadow-lg"
      style={{ width: size, height: size }}
    >
      <svg
        className="w-full h-full text-[var(--accent)]"
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="60" cy="60" r="58" stroke="currentColor" strokeWidth="2" />
        <text
          x="50%"
          y="58%"
          dominantBaseline="middle"
          textAnchor="middle"
          fontFamily="'Space Grotesk', sans-serif"
          fontWeight="700"
          fontSize={size * 0.34}
          fill="var(--text)"
          opacity={0.95}
        >
          AZ
        </text>
      </svg>
      <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-black/40" />
    </motion.div>
  )
}
