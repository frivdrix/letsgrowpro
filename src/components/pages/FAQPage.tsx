import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp, Search }
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { BaseCrudService } from '@/integrations'
import { FrequentlyAskedQuestions } from 

export default function FAQPage() {
  const [faqs, setFaqs] = useState<FrequentlyAskedQuestions
  const [filteredFaqs, setFilteredFaqs] = useState<
  const [loading, setLoading] = useState(
  const [searchTerm, setSearchTerm] = useState
  const [selectedCategory, setSelectedCategory
  const [openItems, setOpenItems] = useState<

  useEffect(() => {
    const fetchFaqs = async () => {
      try {
        const { items } = await BaseCrudService
        const sortedFaqs = items.sort((a, b
          // Featured items first, then by display order
          if (a.isFeatured && !b.isFeatured
          if (!a.isFeatured && b.isFeatured
          return (a.displayOrder || 0) - 
        });
        setFaqs(sortedFaqs);



