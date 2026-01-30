'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#050505] text-white p-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="space-y-8"
      >
        <div className="space-y-2">
          <h1 className="text-9xl font-bold tracking-tighter text-white/10">404</h1>
          <h2 className="text-4xl font-bold tracking-tight">Signal Lost.</h2>
          <p className="text-zinc-500 text-lg max-w-md mx-auto">
            The neural path you followed does not exist. The workspace has consolidated this entropy.
          </p>
        </div>
        
        <Link 
          href="/"
          className="inline-flex items-center gap-2 px-8 py-3 bg-white text-black rounded-full font-bold hover:bg-zinc-200 transition-all active:scale-95"
        >
          <ArrowLeft size={16} />
          Return to Workspace
        </Link>
      </motion.div>
    </div>
  )
}
