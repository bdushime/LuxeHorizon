import { useState } from 'react'
import { motion } from 'framer-motion'
import './PortalGate.css'

const lineIn = {
  hidden: { opacity: 0, y: 14 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }
}

export default function PortalGate({ isOpen, onSelectTourism }) {
  const [selected, setSelected] = useState(false)
  const [exiting, setExiting] = useState(false)
  const [flash, setFlash] = useState(false)

  if (!isOpen) return null

  const handleEnter = () => {
    if (selected) return
    setFlash(true)
    setTimeout(() => setFlash(false), 300)
    setSelected(true)
    setTimeout(() => setExiting(true), 400)
    setTimeout(() => {
      onSelectTourism()
    }, 900)
  }

  return (
    <motion.div
      animate={{ opacity: exiting ? 0 : 1 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[200] flex flex-col select-none bg-[#0B0C0E] text-[#F8F6F0] overflow-hidden"
    >
      {/* Shutter flash on selection */}
      {flash && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.85, 0] }}
          transition={{ duration: 0.3 }}
          className="pointer-events-none absolute inset-0 z-[205] bg-white"
        />
      )}

      {/* Single Opening Landing Screen — Medium Text Headline */}
      <div
        onClick={handleEnter}
        className="relative z-0 flex-1 cursor-pointer overflow-hidden group flex flex-col justify-between p-8 sm:p-12 md:p-16"
      >
        <motion.img
          src="/images/opening-screen/opening-screen-team-walk.webp"
          alt="The Luxe Horizons Africa team walking along a bamboo-lined path"
          animate={{
            scale: selected ? 1.08 : [1, 1.05, 1]
          }}
          transition={{
            scale: selected ? { duration: 0.8 } : { duration: 18, repeat: Infinity, ease: 'easeInOut' }
          }}
          className="absolute inset-0 h-full w-full object-cover object-[center_60%]"
        />
        {/* Darkening behind the wording (side on wide screens, bottom on tall ones) */}
        <div className="portal-shade" />

        {/* Top Header Logo */}
        <div className="relative z-10 flex items-center justify-between w-full">
          <img
            src="/LuxeHorizon-removebg-preview.webp"
            alt="Luxe Horizons Africa"
            className="portal-logo h-12 sm:h-16 w-auto object-contain"
          />
        </div>

        {/* Wording: one font, one colour, stacked — placed beside / below the
            team so it never sits on anyone's face (see PortalGate.css). */}
        <motion.div
          className="portal-copy"
          initial="hidden"
          animate="shown"
          variants={{ shown: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } } }}
        >
          <motion.p className="portal-line" variants={lineIn}>
            Expert Local DMC
          </motion.p>
          <motion.span className="portal-rule" variants={lineIn} aria-hidden="true" />
          <h1>
            <motion.span className="portal-line" variants={lineIn}>We Love</motion.span>
            <motion.span className="portal-line" variants={lineIn}>What We Do.</motion.span>
            <motion.span className="portal-line" variants={lineIn}>You Will Love Where</motion.span>
            <motion.span className="portal-line" variants={lineIn}>We Take You.</motion.span>
          </h1>
        </motion.div>

        {/* spacer keeps the logo at the top and "Explore" at the bottom */}
        <div className="flex-1" />

        {/* Bottom subtle indicator */}
        <div className="relative z-10 flex w-full items-center justify-end text-xs text-[#F8F6F0] pt-4">
          <span className="flex items-center gap-3 text-[#c6a15b] font-extrabold tracking-wider text-xl sm:text-2xl drop-shadow-md">
            <span>Explore</span>
            <span className="text-2xl sm:text-3xl">&rarr;</span>
          </span>
        </div>
      </div>
    </motion.div>
  )
}
