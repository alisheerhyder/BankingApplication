"use client"

import { useEffect } from "react"
import { AlertCircle, X } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ConfirmationModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  title: string
  message: string
  confirmText?: string
  cancelText?: string
}

export default function ConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
}: ConfirmationModalProps) {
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

        <div className="p-8 text-center space-y-6">
          <div className="flex justify-center">
            <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center animate-scale-in">
              <AlertCircle className="w-12 h-12 text-accent" />
            </div>
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-foreground">{title}</h2>
            <p className="text-muted-foreground leading-relaxed">{message}</p>
          </div>

          <div className="flex gap-3">
            <Button onClick={onClose} variant="outline" className="flex-1 bg-transparent">
              {cancelText}
            </Button>
            <Button onClick={onConfirm} className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90">
              {confirmText}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
