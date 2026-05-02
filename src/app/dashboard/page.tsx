import { Navbar } from "@/components/layout/Navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Library, Briefcase, Users, HelpCircle, ArrowUpRight, Clock, MapPin } from "lucide-react"
import Link from "next/link"

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto p-4 md:p-8 space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold font-headline text-primary">Welcome back, Aryan</h1>
            <p className="text-muted-foreground">Here's what's happening in your college community today.</p>
          </div>
          <div className="flex gap-2">
            <Link href="/resources/upload">
              <Button className="bg-primary hover:bg-primary/90">Upload Resource</Button>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border-l-4 border-l-primary shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Resources</p>
                <p className="text-2xl font-bold">156</p>
              </div>
              <Library className="h-8 w-8 text-primary opacity-20" />
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-accent shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Opportunities</p>
                <p className="text-2xl font-bold">24</p>
              </div>
              <Briefcase className="h-8 w-8 text-accent opacity-20" />
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-primary shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Community Posts</p>
                <p className="text-2xl font-bold">89</p>
              </div>
              <Users className="h-8 w-8 text-primary opacity-20" />
            </CardContent>
          </Card>
          <Card className="border-l-4 border-l-accent shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Active Requests</p>
                <p className="text-2xl font-bold">12</p>
              </div>
              <HelpCircle className="h-8 w-8 text-accent opacity-20" />
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div className="space-y-1">
                <CardTitle className="text-xl font-headline">Recent Resources</CardTitle>
                <CardDescription>Latest approved materials for Computer Science.</CardDescription>
              </div>
              <Link href="/resources">
                <Button variant="ghost" size="sm" className="text-primary gap-1">View All <ArrowUpRight className="h-3 w-3" /></Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 pt-4">
                {[
                  { title: "Data Structures & Algorithms - Sem 3", subject: "DSA", author: "Priya Singh", date: "2h ago" },
                  { title: "Operating Systems Lecture Notes", subject: "OS", author: "Mr. Gupta", date: "5h ago" },
                  { title: "Computer Networks Past Paper 2025", subject: "CN", author: "Rahul Verma", date: "Yesterday" }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-secondary/20 transition-colors">
                    <div className="space-y-1">
                      <p className="text-sm font-bold">{item.title}</p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Badge variant="secondary" className="font-normal">{item.subject}</Badge>
                        <span>By {item.author}</span>
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">{item.date}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div className="space-y-1">
                <CardTitle className="text-xl font-headline">Closing Opportunities</CardTitle>
                <CardDescription>Apply before the deadlines.</CardDescription>
              </div>
              <Link href="/opportunities">
                <Button variant="ghost" size="sm" className="text-primary gap-1">View All <ArrowUpRight className="h-3 w-3" /></Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 pt-4">
                {[
                  { role: "SDE Intern", company: "Google", deadline: "In 2 days", type: "Internship" },
                  { role: "Backend Developer", company: "Zomato", deadline: "In 5 days", type: "Full-time" },
                  { role: "React Workshop Mentor", company: "GDSC", deadline: "In 1 week", type: "Volunteer" }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 rounded-lg border bg-card hover:bg-secondary/20 transition-colors">
                    <div className="space-y-1">
                      <p className="text-sm font-bold">{item.role}</p>
                      <p className="text-xs text-muted-foreground">{item.company} • {item.type}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <Badge variant={idx === 0 ? "destructive" : "outline"} className="text-[10px] h-5">{item.deadline}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div className="space-y-1">
                <CardTitle className="text-xl font-headline">Community Activity</CardTitle>
                <CardDescription>What people are talking about.</CardDescription>
              </div>
              <Link href="/community">
                <Button variant="ghost" size="sm" className="text-primary gap-1">View All <ArrowUpRight className="h-3 w-3" /></Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 pt-4">
                {[
                  { user: "Sneha", title: "Looking for a roommate near South Campus", type: "Rooms" },
                  { user: "Anmol", title: "Found a bunch of keys near Block A", type: "Lost & Found" },
                  { user: "Vikram", title: "Selling my 2nd hand graphics card", type: "Marketplace" }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-4 p-3 rounded-lg border bg-card">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                      {item.user[0]}
                    </div>
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-medium text-muted-foreground">{item.user}</p>
                        <Badge variant="secondary" className="text-[10px] h-5">{item.type}</Badge>
                      </div>
                      <p className="text-sm font-bold leading-tight">{item.title}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <div className="space-y-1">
                <CardTitle className="text-xl font-headline">My Requests Status</CardTitle>
                <CardDescription>Track your help request progress.</CardDescription>
              </div>
              <Link href="/support">
                <Button variant="ghost" size="sm" className="text-primary gap-1">New Request <ArrowUpRight className="h-3 w-3" /></Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 pt-4">
                {[
                  { subject: "Emergency fund for medical emergency", status: "Approved", urgency: "Emergency" },
                  { subject: "Need help with Physics notes", status: "Resolved", urgency: "Standard" }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 rounded-lg border bg-card">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        {item.urgency === "Emergency" && <Badge variant="destructive" className="h-4 w-4 rounded-full p-0 flex items-center justify-center" />}
                        <p className="text-sm font-bold">{item.subject}</p>
                      </div>
                      <p className="text-xs text-muted-foreground">Status: {item.status}</p>
                    </div>
                    <Badge variant={item.status === "Approved" ? "default" : "secondary"}>{item.status}</Badge>
                  </div>
                ))}
                { [].length === 0 && (
                  <div className="h-24 flex items-center justify-center border border-dashed rounded-lg text-muted-foreground text-sm">
                    No active requests
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}