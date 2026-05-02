"use client"

import { useState } from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Briefcase, Calendar, MapPin, Search, ExternalLink, Clock } from "lucide-react"

export default function OpportunitiesBoard() {
  const [searchTerm, setSearchTerm] = useState("")

  const opportunities = [
    { id: "1", role: "Software Engineering Intern", company: "Google", category: "Internships", type: "Internship", location: "Bangalore (Remote)", deadline: "2026-04-15", status: "open", tags: ["Python", "Systems"] },
    { id: "2", role: "Graduate Engineer Trainee", company: "Reliance Industries", category: "Jobs", type: "Full-time", location: "Mumbai", deadline: "2026-04-10", status: "closing_soon", tags: ["Mechanical", "Manufacturing"] },
    { id: "3", role: "HackTheWeb 2026", company: "MLH", category: "Hackathons", type: "Event", location: "Online", deadline: "2026-05-01", status: "open", tags: ["Web", "Competition"] },
    { id: "4", role: "Alumni Mentorship Circle", company: "Society Alumni", category: "Mentorship", type: "Volunteer", location: "College Campus", deadline: "2026-04-20", status: "open", tags: ["Career", "Guidance"] },
    { id: "5", role: "Frontend Developer", company: "Razorpay", category: "Jobs", type: "Full-time", location: "Remote", deadline: "2026-04-05", status: "closed", tags: ["React", "Typescript"] }
  ]

  const statusColors: Record<string, string> = {
    open: "bg-green-100 text-green-800 border-green-200",
    closing_soon: "bg-amber-100 text-amber-800 border-amber-200",
    closed: "bg-red-100 text-red-800 border-red-200"
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto p-4 md:p-8 space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold font-headline text-primary">Opportunities Board</h1>
            <p className="text-muted-foreground">Career-defining roles and events, curated for our community.</p>
          </div>
          <Badge variant="secondary" className="px-3 py-1 font-medium">Role: Khabri (Uploader)</Badge>
        </div>

        <div className="space-y-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search by role, company, or skills..." 
                className="pl-10 h-12 shadow-sm"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
            </div>
            <Tabs defaultValue="all" className="w-full md:w-auto">
              <TabsList className="h-12">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="internships">Internships</TabsTrigger>
                <TabsTrigger value="jobs">Jobs</TabsTrigger>
                <TabsTrigger value="events">Events</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {opportunities.filter(o => o.role.toLowerCase().includes(searchTerm.toLowerCase())).map((opp) => (
              <Card key={opp.id} className="flex flex-col h-full hover:shadow-lg transition-all border-t-4 border-t-accent">
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="outline" className={statusColors[opp.status]}>
                      {opp.status.replace('_', ' ')}
                    </Badge>
                    <span className="text-[10px] uppercase tracking-wider font-bold text-muted-foreground">{opp.category}</span>
                  </div>
                  <CardTitle className="text-xl font-headline leading-tight">{opp.role}</CardTitle>
                  <CardDescription className="text-lg font-medium text-primary">{opp.company}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1 space-y-4">
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4" /> {opp.location}
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="h-4 w-4" /> Deadline: {opp.deadline}
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Clock className="h-4 w-4" /> {opp.type}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {opp.tags.map(tag => (
                      <Badge key={tag} variant="secondary" className="text-[10px] bg-secondary/50">{tag}</Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="pt-4 border-t bg-secondary/5">
                  <Button className="w-full gap-2 bg-accent hover:bg-accent/90" disabled={opp.status === 'closed'}>
                    Apply Now <ExternalLink className="h-4 w-4" />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}