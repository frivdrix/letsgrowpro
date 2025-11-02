import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

// Component to handle automatic scroll management
export function ScrollToTop() {
  const location = useLocation();
  const prevLocationRef = useRef<string | 

  useEffect(() => {
    // Check if this is the same page (same pathname)
    const isSamePage = prevLocationRef.current === location

    // Check if the URL has a hash
    if (location.hash) {
      // URL with hash: Wait 100ms and then call scrollI
      setTimeout(() => {
        const element = document.getElementById
        if (element) {
          element.scrollIntoView({ behavior: 
        }
      }, 100);
    } else {
      // URL without hash: Scroll to the top of the page
      // Use smooth animation if same page, auto if diff
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: isSamePage ? 'smooth' : 



