"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Users, FileText, HelpCircle, CheckCircle2, XCircle, AlertCircle } from "lucide-react"
import { aiHelpRequestSummaryForAdmin } from "@/ai/flows/ai-help-request-summary-for-admin"
import { toast } from "@/hooks/use-toast"

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("resources")
  
  // Mock data for management
  const [resources, setResources] = useState([
    { id: "1", title: "DSA Mid-Sem Notes", author: "Aryan", category: "Notes", status: "pending" },
    { id: "2", title: "CN End-Sem Paper 2024", author: "Priya", category: "End Sem Paper", status: "pending" },
    { id: "3", title: "Thermodynamics Lab Manual", author: "Rahul", category: "Lab Files", status: "pending" }
  ])

  const [users, setUsers] = useState([
    { id: "u1", name: "Amit Kumar", college: "IIT Delhi", date: "2026-04-01", verified: false },
    { id: "u2", name: "Sanya Malhotra", college: "BITS Pilani", date: "2026-04-02", verified: false }
  ])

  const [requests, setRequests] = useState([
    { id: "r1", subject: "Emergency Medical Fund", details: "Urgent need for surgery for a 3rd year student who lost their father recently.", urgency: "Emergency", status: "Pending", anonymous: false },
    { id: "r2", subject: "Mentorship for FAANG", details: "I'm a 2nd year student looking for a mentor who can guide me through internship preparations.", urgency: "Standard", status: "Pending", anonymous: true }
  ])

  const [summaries, setSummaries] = useState<Record<string, string>>({})

  useEffect(() => {
    // Automatically summarize help requests for admins
    requests.forEach(async (req) => {
      if (!summaries[req.id]) {
        try {
          const res = await aiHelpRequestSummaryForAdmin({ subject: req.subject, details: req.details })
          setSummaries(prev => ({ ...prev, [req.id]: res.summary }))
        } catch (e) {
          console.error(e)
        }
      }
    })
  }, [requests])

  const handleResourceAction = (id: string, approve: boolean) => {
    setResources(prev => prev.filter(r => r.id !== id))
    toast({ title: approve ? "Resource Approved" : "Resource Rejected", description: `Item ${id} has been processed.` })
  }

  const handleUserVerify = (id: string, approve: boolean) => {
    setUsers(prev => prev.filter(u => u.id !== id))
    toast({ title: approve ? "User Verified" : "User Rejected", description: `Profile ${id} updated.` })
  }

  const handleRequestStatus = (id: string, status: string) => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status } : r))
    toast({ title: "Status Updated", description: `Request ${id} marked as ${status}.` })
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto p-4 md:p-8 space-y-8">
        <h1 className="text-3xl font-bold font-headline text-primary">Admin Control Center</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="shadow-sm">
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Total Users</p>
                <p className="text-2xl font-bold">1,248</p>
              </div>
              <Users className="h-8 w-8 text-primary opacity-20" />
            </CardContent>
          </Card>
          <Card className="shadow-sm">
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Pending Resources</p>
                <p className="text-2xl font-bold">{resources.length}</p>
              </div>
              <FileText className="h-8 w-8 text-primary opacity-20" />
            </CardContent>
          </Card>
          <Card className="shadow-sm">
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Community Posts</p>
                <p className="text-2xl font-bold">4,520</p>
              </div>
              <Users className="h-8 w-8 text-accent opacity-20" />
            </CardContent>
          </Card>
          <Card className="shadow-sm">
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Pending Requests</p>
                <p className="text-2xl font-bold">{requests.filter(r => r.status === 'Pending').length}</p>
              </div>
              <HelpCircle className="h-8 w-8 text-accent opacity-20" />
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="resources" className="gap-2"><FileText className="h-4 w-4" /> Pending Resources</TabsTrigger>
            <TabsTrigger value="users" className="gap-2"><Users className="h-4 w-4" /> User Verifications</TabsTrigger>
            <TabsTrigger value="requests" className="gap-2"><HelpCircle className="h-4 w-4" /> Help Requests</TabsTrigger>
          </TabsList>

          <TabsContent value="resources">
            <Card>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Author</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {resources.length === 0 ? (
                    <TableRow><TableCell colSpan={4} className="text-center py-10 text-muted-foreground">No pending resources</TableCell></TableRow>
                  ) : resources.map((res) => (
                    <TableRow key={res.id}>
                      <TableCell className="font-medium">{res.title}</TableCell>
                      <TableCell>{res.author}</TableCell>
                      <TableCell><Badge variant="outline">{res.category}</Badge></TableCell>
                      <TableCell className="text-right space-x-2">
                        <Button size="sm" variant="outline" className="text-primary" onClick={() => handleResourceAction(res.id, true)}>Approve</Button>
                        <Button size="sm" variant="ghost" className="text-destructive" onClick={() => handleResourceAction(res.id, false)}>Reject</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>

          <TabsContent value="users">
            <Card>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>College</TableHead>
                    <TableHead>Joined Date</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.length === 0 ? (
                    <TableRow><TableCell colSpan={4} className="text-center py-10 text-muted-foreground">No pending verifications</TableCell></TableRow>
                  ) : users.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell className="font-medium">{user.name}</TableCell>
                      <TableCell>{user.college}</TableCell>
                      <TableCell>{user.date}</TableCell>
                      <TableCell className="text-right space-x-2">
                        <Button size="sm" variant="outline" className="text-primary" onClick={() => handleUserVerify(user.id, true)}>Verify</Button>
                        <Button size="sm" variant="ghost" className="text-destructive" onClick={() => handleUserVerify(user.id, false)}>Reject</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>

          <TabsContent value="requests">
            <Card>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Subject</TableHead>
                    <TableHead>AI Summary</TableHead>
                    <TableHead>Urgency</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Update Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {requests.length === 0 ? (
                    <TableRow><TableCell colSpan={5} className="text-center py-10 text-muted-foreground">No active help requests</TableCell></TableRow>
                  ) : requests.map((req) => (
                    <TableRow key={req.id}>
                      <TableCell className="font-medium">
                        {req.anonymous ? <Badge variant="secondary">Anonymous</Badge> : req.subject}
                      </TableCell>
                      <TableCell className="max-w-xs text-xs italic">
                        {summaries[req.id] || <span className="flex items-center gap-1"><Loader2 className="h-3 w-3 animate-spin" /> Summarizing...</span>}
                      </TableCell>
                      <TableCell>
                        <Badge variant={req.urgency === 'Emergency' ? 'destructive' : 'outline'} className="gap-1">
                          {req.urgency === 'Emergency' && <AlertCircle className="h-3 w-3" />}
                          {req.urgency}
                        </Badge>
                      </TableCell>
                      <TableCell>
                         <Badge variant={req.status === 'Pending' ? 'default' : 'secondary'}>{req.status}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Select value={req.status} onValueChange={(val) => handleRequestStatus(req.id, val)}>
                          <SelectTrigger className="w-[130px] ml-auto h-8">
                            <SelectValue placeholder="Update Status" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Pending">Pending</SelectItem>
                            <SelectItem value="Approved">Approved</SelectItem>
                            <SelectItem value="Resolved">Resolved</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}

function Loader2(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  )
}