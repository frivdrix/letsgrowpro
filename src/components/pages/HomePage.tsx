import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, TrendingUp, Target, 
import { Button } from '@/components/ui/button'
import { Image } from '@/components/ui/image'
import { BaseCrudService } from '@/integrations'
import { PartnerLogos, Services, CaseStudies

// Animated Logo Component
const AnimatedLogo = () => {
  const letters = "LetsGrowPro".split("")
  
  return (
    <div className="flex items-center">
      {letters.map((letter, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            delay: index * 0.1,
            duration: 0.6,
            ease: "easeOut"
          }}
          whileHover={{ 
            scale: 1.1,
            color: "#00ff77",



