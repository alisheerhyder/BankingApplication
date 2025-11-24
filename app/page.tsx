"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Shield, Zap, Lock, ArrowRight, Star, TrendingUp, Users, Clock } from "lucide-react"

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in-up")
          }
        })
      },
      { threshold: 0.1 },
    )

    const elements = document.querySelectorAll(".animate-on-scroll")
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section ref={heroRef} className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="text-center space-y-8">
            <div className="inline-block">
              <span className="text-sm font-medium px-4 py-2 bg-primary/10 text-primary rounded-full animate-fade-in-down">
                Welcome to the Future of Banking
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-foreground animate-fade-in-up text-balance">
              Banking Made
              <span className="block text-primary animate-pulse-slow">Simple & Secure</span>
            </h1>

            <p
              className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-fade-in-up"
              style={{ animationDelay: "0.2s" }}
            >
              Experience seamless digital banking with advanced security, instant transfers, and 24/7 accessibility.
              Your money, your way.
            </p>

            <div
              className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up"
              style={{ animationDelay: "0.4s" }}
            >
              <Link href="/signup">
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-primary text-primary-foreground hover:bg-primary/90 group"
                >
                  Get Started
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                  Login to Account
                </Button>
              </Link>
            </div>

            <div
              className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-12 animate-fade-in-up"
              style={{ animationDelay: "0.6s" }}
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">100K+</div>
                <div className="text-sm text-muted-foreground">Active Users</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary">99.9%</div>
                <div className="text-sm text-muted-foreground">Uptime</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent">$2B+</div>
                <div className="text-sm text-muted-foreground">Transacted</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-foreground">24/7</div>
                <div className="text-sm text-muted-foreground">Support</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-bold text-foreground">Why Choose SecureBank?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Built with cutting-edge technology to provide you with the best banking experience
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="animate-on-scroll border-border hover:shadow-lg transition-shadow">
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">Bank-Level Security</h3>
                <p className="text-muted-foreground leading-relaxed">
                  256-bit encryption and multi-factor authentication to keep your money safe
                </p>
              </CardContent>
            </Card>

            <Card
              className="animate-on-scroll border-border hover:shadow-lg transition-shadow"
              style={{ animationDelay: "0.1s" }}
            >
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                  <Zap className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">Instant Transfers</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Send and receive money instantly with zero delays or hidden fees
                </p>
              </CardContent>
            </Card>

            <Card
              className="animate-on-scroll border-border hover:shadow-lg transition-shadow"
              style={{ animationDelay: "0.2s" }}
            >
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                  <Lock className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">Privacy First</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Your data is encrypted and never shared with third parties
                </p>
              </CardContent>
            </Card>

            <Card
              className="animate-on-scroll border-border hover:shadow-lg transition-shadow"
              style={{ animationDelay: "0.3s" }}
            >
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">Real-Time Analytics</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Track your spending and savings with detailed insights and reports
                </p>
              </CardContent>
            </Card>

            <Card
              className="animate-on-scroll border-border hover:shadow-lg transition-shadow"
              style={{ animationDelay: "0.4s" }}
            >
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">Easy Account Management</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Manage multiple accounts from one simple, intuitive dashboard
                </p>
              </CardContent>
            </Card>

            <Card
              className="animate-on-scroll border-border hover:shadow-lg transition-shadow"
              style={{ animationDelay: "0.5s" }}
            >
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                  <Clock className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-foreground">24/7 Support</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Our dedicated team is always here to help you with any questions
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-bold text-foreground">How It Works</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Get started with SecureBank in three simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-4 animate-on-scroll">
              <div className="relative">
                <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto animate-float">
                  <span className="text-3xl font-bold text-primary-foreground">1</span>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-foreground">Create Account</h3>
              <p className="text-muted-foreground leading-relaxed">
                Sign up in minutes with just your email and create a secure password
              </p>
            </div>

            <div className="text-center space-y-4 animate-on-scroll" style={{ animationDelay: "0.2s" }}>
              <div className="relative">
                <div
                  className="w-20 h-20 bg-secondary rounded-full flex items-center justify-center mx-auto animate-float"
                  style={{ animationDelay: "1s" }}
                >
                  <span className="text-3xl font-bold text-secondary-foreground">2</span>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-foreground">Add Funds</h3>
              <p className="text-muted-foreground leading-relaxed">
                Deposit money securely using various payment methods
              </p>
            </div>

            <div className="text-center space-y-4 animate-on-scroll" style={{ animationDelay: "0.4s" }}>
              <div className="relative">
                <div
                  className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto animate-float"
                  style={{ animationDelay: "2s" }}
                >
                  <span className="text-3xl font-bold text-accent-foreground">3</span>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-foreground">Start Banking</h3>
              <p className="text-muted-foreground leading-relaxed">
                Transfer money, pay bills, and manage your finances effortlessly
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-bold text-foreground">What Our Users Say</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Join thousands of satisfied customers who trust SecureBank
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="animate-on-scroll border-border">
              <CardContent className="p-6 space-y-4">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  "SecureBank has completely transformed how I manage my finances. The instant transfers are a
                  game-changer!"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="font-semibold text-primary">JD</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">John Doe</div>
                    <div className="text-sm text-muted-foreground">Entrepreneur</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="animate-on-scroll border-border" style={{ animationDelay: "0.1s" }}>
              <CardContent className="p-6 space-y-4">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  "The security features give me peace of mind. I feel safe knowing my money is protected with the best
                  technology."
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center">
                    <span className="font-semibold text-secondary">SK</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Sarah Kim</div>
                    <div className="text-sm text-muted-foreground">Designer</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="animate-on-scroll border-border" style={{ animationDelay: "0.2s" }}>
              <CardContent className="p-6 space-y-4">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground leading-relaxed">
                  "Best banking app I've ever used. Simple, fast, and the customer support is outstanding!"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                    <span className="font-semibold text-accent">MP</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Mike Peters</div>
                    <div className="text-sm text-muted-foreground">Developer</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl">
          <Card className="bg-primary text-primary-foreground border-0 overflow-hidden relative">
            <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary/80" />
            <CardContent className="p-12 text-center space-y-6 relative z-10">
              <h2 className="text-4xl font-bold text-balance">Ready to Get Started?</h2>
              <p className="text-primary-foreground/90 text-lg max-w-2xl mx-auto leading-relaxed">
                Join SecureBank today and experience the future of digital banking. No hidden fees, no hassle.
              </p>
              <Link href="/signup">
                <Button size="lg" variant="secondary" className="group">
                  Create Your Account
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  )
}
