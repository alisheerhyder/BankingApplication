"use client"

import { useEffect } from "react"
import { CheckCircle2, X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface SuccessModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  message: string
}

export default function SuccessModal({ isOpen, onClose, title, message }: SuccessModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-background/80 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      />
      <div className="relative bg-card border border-border rounded-2xl shadow-2xl max-w-md w-full animate-in zoom-in-95 duration-300">
        <Button variant="ghost" size="icon" className="absolute top-4 right-4 rounded-full" onClick={onClose}>
          <X className="w-5 h-5" />
        </Button>

        <div className="p-8 text-center space-y-4">
          <div className="flex justify-center">
            <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center animate-scale-in">
              <CheckCircle2 className="w-12 h-12 text-success" />
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-foreground">{title}</h2>
            <p className="text-muted-foreground leading-relaxed">{message}</p>
          </div>

          <Button onClick={onClose} className="w-full bg-success text-success-foreground hover:bg-success/90">
            Continue
          </Button>
        </div>
      </div>
    </div>
  )
}
