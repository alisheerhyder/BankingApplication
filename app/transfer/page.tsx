"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Navbar from "@/components/navbar"
import SuccessModal from "@/components/success-modal"
import ConfirmationModal from "@/components/confirmation-modal"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Send, DollarSign, User, Lock, ArrowRight } from "lucide-react"

export default function TransferPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    senderName: "",
    password: "",
    receiverName: "",
    amount: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isLoading, setIsLoading] = useState(false)
  const [showConfirmModal, setShowConfirmModal] = useState(false)
  const [showSuccessModal, setShowSuccessModal] = useState(false)

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.senderName.trim()) {
      newErrors.senderName = "Your name is required"
    }

    if (!formData.password) {
      newErrors.password = "Password is required"
    }

    if (!formData.receiverName.trim()) {
      newErrors.receiverName = "Receiver name is required"
    }

    if (!formData.amount) {
      newErrors.amount = "Amount is required"
    } else if (Number.parseFloat(formData.amount) <= 0) {
      newErrors.amount = "Amount must be greater than 0"
    } else if (isNaN(Number.parseFloat(formData.amount))) {
      newErrors.amount = "Please enter a valid amount"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    setShowConfirmModal(true)
  }

  const handleConfirm = async () => {
    setShowConfirmModal(false)
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsLoading(false)
    setShowSuccessModal(true)
  }

  const handleSuccessModalClose = () => {
    setShowSuccessModal(false)
    setFormData({ senderName: "", password: "", receiverName: "", amount: "" })
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar isLoggedIn username="User" />

      <div className="pt-24 pb-12 px-4">
        <div className="container mx-auto max-w-2xl">
          <div className="text-center mb-8 animate-fade-in-down">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center">
                <Send className="w-10 h-10 text-accent-foreground" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Transfer Money</h1>
            <p className="text-muted-foreground">Send money instantly to any SecureBank account</p>
          </div>

          <Card className="border-border animate-fade-in-up">
            <CardHeader>
              <CardTitle>Transfer Details</CardTitle>
              <CardDescription>Enter the transfer information below</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="senderName">Your Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="senderName"
                      type="text"
                      placeholder="Enter your name"
                      value={formData.senderName}
                      onChange={(e) => {
                        setFormData({ ...formData, senderName: e.target.value })
                        if (errors.senderName) setErrors({ ...errors, senderName: "" })
                      }}
                      className={errors.senderName ? "border-destructive pl-10" : "pl-10"}
                    />
                  </div>
                  {errors.senderName && <p className="text-sm text-destructive">{errors.senderName}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="password"
                      type="password"
                      placeholder="Enter your password"
                      value={formData.password}
                      onChange={(e) => {
                        setFormData({ ...formData, password: e.target.value })
                        if (errors.password) setErrors({ ...errors, password: "" })
                      }}
                      className={errors.password ? "border-destructive pl-10" : "pl-10"}
                    />
                  </div>
                  {errors.password && <p className="text-sm text-destructive">{errors.password}</p>}
                </div>

                <div className="relative py-4">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-border"></div>
                  </div>
                  <div className="relative flex justify-center">
                    <span className="bg-card px-4 text-sm text-muted-foreground">Transfer To</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="receiverName">Receiver Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="receiverName"
                      type="text"
                      placeholder="Enter receiver's name"
                      value={formData.receiverName}
                      onChange={(e) => {
                        setFormData({ ...formData, receiverName: e.target.value })
                        if (errors.receiverName) setErrors({ ...errors, receiverName: "" })
                      }}
                      className={errors.receiverName ? "border-destructive pl-10" : "pl-10"}
                    />
                  </div>
                  {errors.receiverName && <p className="text-sm text-destructive">{errors.receiverName}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="amount">Amount (USD)</Label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="amount"
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      value={formData.amount}
                      onChange={(e) => {
                        setFormData({ ...formData, amount: e.target.value })
                        if (errors.amount) setErrors({ ...errors, amount: "" })
                      }}
                      className={errors.amount ? "border-destructive pl-10" : "pl-10"}
                    />
                  </div>
                  {errors.amount && <p className="text-sm text-destructive">{errors.amount}</p>}
                </div>

                <div className="bg-muted/50 rounded-lg p-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Transfer Amount:</span>
                    <span className="font-semibold text-foreground">${formData.amount || "0.00"}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Transfer Fee:</span>
                    <span className="font-semibold text-foreground">$0.00</span>
                  </div>
                  <div className="pt-2 border-t border-border flex justify-between">
                    <span className="font-semibold text-foreground">Total:</span>
                    <span className="font-bold text-lg text-accent">${formData.amount || "0.00"}</span>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-accent text-accent-foreground hover:bg-accent/90 group"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    "Processing..."
                  ) : (
                    <>
                      Review Transfer
                      <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>

      <ConfirmationModal
        isOpen={showConfirmModal}
        onClose={() => setShowConfirmModal(false)}
        onConfirm={handleConfirm}
        title="Confirm Transfer"
        message={`Are you sure you want to transfer $${formData.amount} to ${formData.receiverName}? This action cannot be undone.`}
        confirmText="Confirm & Send"
        cancelText="Cancel"
      />

      <SuccessModal
        isOpen={showSuccessModal}
        onClose={handleSuccessModalClose}
        title="Transfer Complete!"
        message={`Successfully transferred $${formData.amount} to ${formData.receiverName}. The recipient will receive the funds instantly.`}
      />
    </div>
  )
}
