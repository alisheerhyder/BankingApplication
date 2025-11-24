"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Navbar from "@/components/navbar"
import SuccessModal from "@/components/success-modal"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { DollarSign, User } from "lucide-react"

export default function DepositPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    depositorName: "",
    amount: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isLoading, setIsLoading] = useState(false)
  const [showSuccessModal, setShowSuccessModal] = useState(false)

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.depositorName.trim()) {
      newErrors.depositorName = "Depositor name is required"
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

    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsLoading(false)
    setShowSuccessModal(true)
  }

  const handleSuccessModalClose = () => {
    setShowSuccessModal(false)
    setFormData({ depositorName: "", amount: "" })
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar isLoggedIn username="User" />

      <div className="pt-24 pb-12 px-4">
        <div className="container mx-auto max-w-2xl">
          <div className="text-center mb-8 animate-fade-in-down">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center">
                <DollarSign className="w-10 h-10 text-secondary-foreground" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Make a Deposit</h1>
            <p className="text-muted-foreground">Add funds to your SecureBank account securely</p>
          </div>

          <Card className="border-border animate-fade-in-up">
            <CardHeader>
              <CardTitle>Deposit Funds</CardTitle>
              <CardDescription>Enter the deposit details below</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="depositorName">Depositor Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input
                      id="depositorName"
                      type="text"
                      placeholder="Enter depositor's name"
                      value={formData.depositorName}
                      onChange={(e) => {
                        setFormData({ ...formData, depositorName: e.target.value })
                        if (errors.depositorName) setErrors({ ...errors, depositorName: "" })
                      }}
                      className={errors.depositorName ? "border-destructive pl-10" : "pl-10"}
                    />
                  </div>
                  {errors.depositorName && <p className="text-sm text-destructive">{errors.depositorName}</p>}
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
                    <span className="text-muted-foreground">Deposit Amount:</span>
                    <span className="font-semibold text-foreground">${formData.amount || "0.00"}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Processing Fee:</span>
                    <span className="font-semibold text-foreground">$0.00</span>
                  </div>
                  <div className="pt-2 border-t border-border flex justify-between">
                    <span className="font-semibold text-foreground">Total:</span>
                    <span className="font-bold text-lg text-primary">${formData.amount || "0.00"}</span>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90"
                  disabled={isLoading}
                >
                  {isLoading ? "Processing..." : "Complete Deposit"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>

      <SuccessModal
        isOpen={showSuccessModal}
        onClose={handleSuccessModalClose}
        title="Deposit Successful!"
        message={`$${formData.amount} has been successfully deposited to your account. The funds are now available.`}
      />
    </div>
  )
}
