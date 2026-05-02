"use client"

import { useState } from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Library, Download, ThumbsUp, Search, SlidersHorizontal } from "lucide-react"
import Link from "next/link"

export default function ResourceHub() {
  const [searchTerm, setSearchTerm] = useState("")

  const mockResources = [
    { id: "1", title: "Data Structures & Algorithms - Sem 3", subject: "DSA", department: "Computer Science", semester: "3", category: "Notes", author: "Priya Singh", likes: 24, downloads: 145 },
    { id: "2", title: "Microprocessors End-Sem 2023", subject: "MP", department: "Electronics", semester: "4", category: "End Sem Paper", author: "Amit Verma", likes: 12, downloads: 89 },
    { id: "3", title: "Thermodynamics Lecture Slides", subject: "Thermal", department: "Mechanical", semester: "3", category: "Slides", author: "Dr. Sharma", likes: 45, downloads: 210 },
    { id: "4", title: "Civil Surveying Lab Manual", subject: "Surveying", department: "Civil", semester: "4", category: "Lab Guide", author: "Rajesh G.", likes: 8, downloads: 54 },
    { id: "5", title: "Discrete Math Resource Pack", subject: "DM", department: "Computer Science", semester: "1", category: "Resource Pack", author: "Admin", likes: 67, downloads: 432 },
    { id: "6", title: "Analog Circuits MST-1 2024", subject: "Analog", department: "Electronics", semester: "3", category: "MST Paper", author: "Nikhil", likes: 15, downloads: 76 }
  ]

  const filteredResources = mockResources.filter(res => 
    res.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    res.subject.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto p-4 md:p-8 space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold font-headline text-primary">Resource Hub</h1>
            <p className="text-muted-foreground">Find approved study materials, papers, and lecture notes.</p>
          </div>
          <Link href="/resources/upload">
            <Button className="bg-primary hover:bg-primary/90">Upload Resource</Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-headline flex items-center gap-2">
                  <SlidersHorizontal className="h-4 w-4" /> Filters
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Department</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All Departments" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Departments</SelectItem>
                      <SelectItem value="cse">Computer Science</SelectItem>
                      <SelectItem value="ece">Electronics</SelectItem>
                      <SelectItem value="me">Mechanical</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Semester</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All Semesters" />
                    </SelectTrigger>
                    <SelectContent>
                      {['1', '2', '3', '4', '5', '6', '7', '8'].map(s => (
                        <SelectItem key={s} value={s}>Semester {s}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="notes">Notes</SelectItem>
                      <SelectItem value="paper">Papers</SelectItem>
                      <SelectItem value="slides">Slides</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="ghost" className="w-full text-xs" onClick={() => {}}>Clear All Filters</Button>
              </CardFooter>
            </Card>
          </div>

          <div className="lg:col-span-3 space-y-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search by title, subject, or keywords..." 
                className="pl-10 h-12 shadow-sm"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredResources.map((res) => (
                <Card key={res.id} className="hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                      <Badge variant="outline" className="text-[10px] mb-2">{res.category}</Badge>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <ThumbsUp className="h-3 w-3" /> {res.likes}
                      </div>
                    </div>
                    <CardTitle className="text-lg font-headline leading-tight">{res.title}</CardTitle>
                    <CardDescription className="flex items-center gap-2 pt-1">
                      <span className="font-medium text-primary">{res.subject}</span>
                      <span>•</span>
                      <span>By {res.author}</span>
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pb-3">
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary" className="text-[10px]">Sem {res.semester}</Badge>
                      <Badge variant="secondary" className="text-[10px]">{res.department}</Badge>
                    </div>
                  </CardContent>
                  <CardFooter className="pt-3 border-t flex justify-between items-center">
                    <span className="text-xs text-muted-foreground">{res.downloads} downloads</span>
                    <Button size="sm" className="gap-2 bg-primary hover:bg-primary/90">
                      <Download className="h-4 w-4" /> Download
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
            {filteredResources.length === 0 && (
              <div className="text-center py-20 bg-secondary/10 rounded-xl border border-dashed">
                <Library className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-20" />
                <p className="text-muted-foreground font-medium">No resources found matching your search.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

function Label({ children, htmlFor }: { children: React.ReactNode, htmlFor?: string }) {
  return <label htmlFor={htmlFor} className="text-sm font-medium text-muted-foreground">{children}</label>
}