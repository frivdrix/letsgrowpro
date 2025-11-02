import useResizeObserver from "@react-hook/resize-observer"
import { useLayoutEffect, useState } from
import '@/components/ui/image.css'

type Size = {
  width: number
  height: number
}

export const useSize = (ref: React.RefObject

  const [size, setSize] = useState<Size | 

  const updateSize = (newSize: Size): void
    if (!size) {
      setSize(newSize)
      return
    }

    const widthDiff = Math.abs(newSize.width - size.width
    const heightDiff = Math.abs(newSize.height - size.height

    if (widthDiff > threshold || heightDiff > threshold
      setSize(newSize)
    }
  }

  useLayoutEffect(() => {



