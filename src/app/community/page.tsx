"use client"

import { useState } from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { MessageSquare, ThumbsUp, Plus, Tag, Search, MapPin, DollarSign, Package } from "lucide-react"
import { toast } from "@/hooks/use-toast"

export default function CommunityHub() {
  const [activeTab, setActiveTab] = useState("lost-found")
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const mockPosts = [
    { id: "1", author: "Sneha", initial: "S", title: "Looking for a roommate near South Campus", content: "I have a spare room in a 2BHK. Looking for a quiet roommate from 3rd or 4th year.", tab: "Rooms", tags: ["Housing", "South Campus"], date: "2h ago", likes: 5, replies: 2 },
    { id: "2", author: "Anmol", initial: "A", title: "Found a bunch of keys near Block A", content: "Found these near the entrance of Block A this morning. They have a blue keychain.", tab: "Lost & Found", tags: ["Lost", "Block A"], date: "5h ago", likes: 12, replies: 0 },
    { id: "3", author: "Vikram", initial: "V", title: "Selling my 2nd hand graphics card", content: "GTX 1650, 2 years old, perfect condition. Contact if interested.", tab: "Marketplace", tags: ["Sale", "Hardware"], date: "Yesterday", likes: 8, replies: 3 }
  ]

  const tabIcons: Record<string, any> = {
    "Lost & Found": <Package className="h-4 w-4" />,
    "Rooms": <MapPin className="h-4 w-4" />,
    "Marketplace": <DollarSign className="h-4 w-4" />
  }

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault()
    setIsDialogOpen(false)
    toast({ title: "Post Created", description: "Your post is now visible to the community." })
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto p-4 md:p-8 space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold font-headline text-primary">Community Hub</h1>
            <p className="text-muted-foreground">The social heart of our campus network.</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90 gap-2"><Plus className="h-4 w-4" /> New Post</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle className="font-headline text-xl">Create a Community Post</DialogTitle>
                <DialogDescription>Share updates, items, or requests with your peers.</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleCreatePost} className="space-y-4 pt-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Channel</label>
                  <div className="flex gap-2">
                    {["Lost & Found", "Rooms", "Marketplace"].map(t => (
                      <Button 
                        key={t} 
                        type="button" 
                        variant={activeTab === t.toLowerCase().replace(' & ', '-') ? "default" : "outline"}
                        size="sm"
                        className="flex-1 text-xs"
                        onClick={() => setActiveTab(t.toLowerCase().replace(' & ', '-'))}
                      >
                        {t}
                      </Button>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Title</label>
                  <Input placeholder="What's on your mind?" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Content</label>
                  <Textarea placeholder="Provide details, contact info, etc." className="min-h-[120px]" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Tags (optional)</label>
                  <Input placeholder="e.g. Housing, Lost, Urgent" />
                </div>
                <DialogFooter className="pt-4">
                  <Button type="submit" className="w-full bg-primary">Post to Community</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
            <TabsList className="h-12">
              <TabsTrigger value="lost-found" className="gap-2"><Package className="h-4 w-4" /> Lost & Found</TabsTrigger>
              <TabsTrigger value="rooms" className="gap-2"><MapPin className="h-4 w-4" /> Rooms</TabsTrigger>
              <TabsTrigger value="marketplace" className="gap-2"><DollarSign className="h-4 w-4" /> Marketplace</TabsTrigger>
            </TabsList>
            <div className="relative w-full md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search posts..." className="pl-9" />
            </div>
          </div>

          {["lost-found", "rooms", "marketplace"].map(tabValue => (
            <TabsContent key={tabValue} value={tabValue} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockPosts
                  .filter(p => p.tab.toLowerCase().replace(' & ', '-') === tabValue)
                  .map((post) => (
                    <Card key={post.id} className="flex flex-col h-full hover:shadow-md transition-shadow">
                      <CardHeader className="pb-3">
                        <div className="flex justify-between items-center mb-3">
                          <div className="flex items-center gap-2">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback className="bg-primary/10 text-primary text-xs font-bold">{post.initial}</AvatarFallback>
                            </Avatar>
                            <div className="flex flex-col">
                              <span className="text-xs font-bold">{post.author}</span>
                              <span className="text-[10px] text-muted-foreground">{post.date}</span>
                            </div>
                          </div>
                          <Badge variant="secondary" className="text-[10px] gap-1">
                            {tabIcons[post.tab]} {post.tab}
                          </Badge>
                        </div>
                        <CardTitle className="text-lg font-headline leading-tight">{post.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="flex-1">
                        <p className="text-sm text-muted-foreground line-clamp-3 mb-4">{post.content}</p>
                        <div className="flex flex-wrap gap-1">
                          {post.tags.map(tag => (
                            <Badge key={tag} variant="outline" className="text-[10px] flex items-center gap-1">
                              <Tag className="h-2 w-2" /> {tag}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                      <CardFooter className="pt-3 border-t flex justify-between">
                        <div className="flex items-center gap-4">
                          <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors">
                            <ThumbsUp className="h-3 w-3" /> {post.likes}
                          </button>
                          <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors">
                            <MessageSquare className="h-3 w-3" /> {post.replies}
                          </button>
                        </div>
                        <Button size="sm" variant="ghost" className="text-xs h-8">View Details</Button>
                      </CardFooter>
                    </Card>
                  ))}
              </div>
              {mockPosts.filter(p => p.tab.toLowerCase().replace(' & ', '-') === tabValue).length === 0 && (
                <div className="text-center py-20 bg-secondary/10 rounded-xl border border-dashed">
                  <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-20" />
                  <p className="text-muted-foreground font-medium">No posts in this channel yet. Be the first!</p>
                </div>
              )}
            </TabsContent>
          ))}
        </Tabs>
      </main>
    </div>
  )
}