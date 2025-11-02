import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ExternalLink, Calendar, Building
import { Button } from '@/components/ui/button'
import { Image } from '@/components/ui/image'
import { BaseCrudService } from '@/integrations'
import { CaseStudies } from '@/entities';
import { format } from 'date-fns';

export default function CaseStudiesPage()
  const [caseStudies, setCaseStudies] = useState<
  const [loading, setLoading] = useState(

  useEffect(() => {
    const fetchCaseStudies = async () => 
      try {
        const { items } = await BaseCrudService
        setCaseStudies(items);
      } catch (error) {
        console.error('Error fetching case studies:'
      } finally {
        setLoading(false);
      }
    };

    fetchCaseStudies();
  }, []);



