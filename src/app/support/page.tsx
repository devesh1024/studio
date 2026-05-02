"use client"

import { useState } from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { HelpCircle, AlertTriangle, ShieldCheck, Heart, Clock, Loader2, CheckCircle2 } from "lucide-react"
import { toast } from "@/hooks/use-toast"

export default function SupportPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  
  const [formData, setFormData] = useState({
    subject: "",
    urgency: "Standard",
    details: "",
    anonymous: false
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise(r => setTimeout(r, 1500))
    
    setIsSuccess(true)
    setIsSubmitting(false)
    toast({ title: "Request Submitted", description: "Your help request has been received by the admins." })
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto p-4 md:p-8 space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold font-headline text-primary">Support & Help System</h1>
            <p className="text-muted-foreground">A confidential channel for urgent needs and community acts of kindness.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {!isSuccess ? (
              <Card className="shadow-md">
                <CardHeader>
                  <CardTitle className="text-2xl font-headline">Submit a Help Request</CardTitle>
                  <CardDescription>Fill out the details below. Our admin team will review and respond as soon as possible.</CardDescription>
                </CardHeader>
                <form onSubmit={handleSubmit}>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject</Label>
                      <Input 
                        id="subject" 
                        placeholder="e.g. Need urgent financial aid for semester fees" 
                        value={formData.subject}
                        onChange={e => setFormData(prev => ({ ...prev, subject: e.target.value }))}
                        required 
                      />
                    </div>

                    <div className="space-y-3">
                      <Label>Urgency Level</Label>
                      <RadioGroup 
                        value={formData.urgency} 
                        onValueChange={v => setFormData(prev => ({ ...prev, urgency: v }))}
                        className="flex gap-4"
                      >
                        <div className="flex items-center space-x-2 border rounded-md p-3 flex-1 cursor-pointer hover:bg-secondary/20">
                          <RadioGroupItem value="Standard" id="standard" />
                          <Label htmlFor="standard" className="cursor-pointer font-bold">Standard Support</Label>
                        </div>
                        <div className="flex items-center space-x-2 border border-destructive/20 rounded-md p-3 flex-1 cursor-pointer hover:bg-destructive/5">
                          <RadioGroupItem value="Emergency" id="emergency" className="text-destructive border-destructive" />
                          <Label htmlFor="emergency" className="cursor-pointer font-bold text-destructive">Emergency Assistance</Label>
                        </div>
                      </RadioGroup>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="details">Details</Label>
                      <Textarea 
                        id="details" 
                        placeholder="Please describe your situation in detail..." 
                        className="min-h-[150px]"
                        value={formData.details}
                        onChange={e => setFormData(prev => ({ ...prev, details: e.target.value }))}
                      />
                    </div>

                    <div className="flex items-center space-x-2 p-4 bg-primary/5 rounded-lg border border-primary/20">
                      <Checkbox 
                        id="anonymous" 
                        checked={formData.anonymous}
                        onCheckedChange={checked => setFormData(prev => ({ ...prev, anonymous: !!checked }))}
                      />
                      <div className="grid gap-1.5 leading-none">
                        <Label htmlFor="anonymous" className="font-bold flex items-center gap-2">
                          Submit Anonymously <ShieldCheck className="h-4 w-4 text-primary" />
                        </Label>
                        <p className="text-xs text-muted-foreground">
                          Your identity will be hidden from the admin dashboard review screen.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                  <CardFooter className="flex gap-4">
                    <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90" disabled={isSubmitting}>
                      {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <HelpCircle className="h-4 w-4 mr-2" />}
                      Submit Request
                    </Button>
                    <Button type="button" variant="ghost" onClick={() => setFormData({ subject: "", urgency: "Standard", details: "", anonymous: false })}>Reset</Button>
                  </CardFooter>
                </form>
              </Card>
            ) : (
              <Card className="text-center p-12 space-y-6">
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="h-10 w-10 text-primary" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-2xl font-headline font-bold">Request Submitted Successfully!</h2>
                  <p className="text-muted-foreground">We've received your request. You can track its status in your dashboard.</p>
                </div>
                <div className="flex justify-center gap-4">
                  <Button onClick={() => setIsSuccess(false)}>New Request</Button>
                  <Button variant="outline" onClick={() => window.location.href = '/dashboard'}>Go to Dashboard</Button>
                </div>
              </Card>
            )}

            <div className="space-y-4">
              <h3 className="text-xl font-bold font-headline">Frequently Asked Questions</h3>
              <div className="space-y-4">
                {[
                  { q: "Who can see my requests?", a: "Only authorized administrators have access to support requests. If you check the anonymous box, even admins won't see your profile identity." },
                  { q: "How long does it take to get a response?", a: "Emergency requests are prioritized and typically acknowledged within 24 hours. Standard requests are reviewed within 2-3 business days." }
                ].map((item, idx) => (
                  <Card key={idx}>
                    <CardContent className="p-4">
                      <p className="font-bold text-sm mb-1">{item.q}</p>
                      <p className="text-sm text-muted-foreground">{item.a}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <Card className="bg-accent text-white border-none">
              <CardHeader>
                <AlertTriangle className="h-10 w-10 mb-2" />
                <CardTitle className="font-headline text-2xl">Urgent Support</CardTitle>
                <CardDescription className="text-white/80">For critical needs such as medical emergencies or immediate safety concerns.</CardDescription>
              </CardHeader>
              <CardContent className="text-sm">
                <p>If you're in immediate physical danger, please contact local emergency services or campus security directly.</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Supported Tracks</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-4 items-start">
                  <div className="p-2 bg-primary/10 rounded-full">
                    <Heart className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-bold text-sm">Community Support</p>
                    <p className="text-xs text-muted-foreground">Non-urgent acts like finding a mentor, requesting study materials, or seeking items.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start">
                  <div className="p-2 bg-accent/10 rounded-full">
                    <Clock className="h-5 w-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-bold text-sm">Academic Help</p>
                    <p className="text-xs text-muted-foreground">Tutoring, notes sharing, and exam preparation assistance.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}