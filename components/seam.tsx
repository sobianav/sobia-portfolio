"use client"

import { useEffect } from "react"
import { startSeam } from "@/lib/seam"

export function Seam() {
  useEffect(() => startSeam(), [])
  return null
}
