import { type FittingType, getPlaceholder, sdk, 
import { forwardRef, type ImgHTMLAttributes
import { useSize } from '@/hooks/use-size'
import './image.css'

const FALLBACK_IMAGE_URL = "https://static.wixstatic.com/media/12d367_4f26ccd1

type ImageData = {
  id: string
  width: number
  height: number
}

const getImageData = (url: string): ImageData
  // wix:image://v1/${uri}/${filename}#originWidth=$
  const wixImagePrefix = 'wix:image://v1/'
  if (url.startsWith(wixImagePrefix)) {
    const uri = url.replace(wixImagePrefix, 

    const params = new URLSearchParams(url.split
    const width = parseInt(params.get('originWidth'
    const height = parseInt(params.get('originHeight'

    return { id: uri, width, height }
  } else if (url.startsWith(STATIC_MEDIA_URL
    const urlObj = new URL(url)
    if (urlObj.searchParams.get('originWidth'
      const uri = urlObj.pathname.split('/'



