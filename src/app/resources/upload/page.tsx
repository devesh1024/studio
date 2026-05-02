"use client"

import { useState } from "react"
import { Navbar } from "@/components/layout/Navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { categorizeResource, AiResourceCategorizationOutput } from "@/ai/flows/ai-resource-categorization"
import { Sparkles, Upload, FileText, Loader2, CheckCircle2 } from "lucide-react"
import { toast } from "@/hooks/use-toast"
import { Progress } from "@/components/ui/progress"
import { useRouter } from "next/navigation"

export default function ResourceUpload() {
  const router = useRouter()
  const [isCategorizing, setIsCategorizing] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [isSuccess, setIsSuccess] = useState(false)
  
  const [formData, setFormData] = useState({
    title: "",
    subject: "",
    department: "",
    year: "",
    semester: "",
    resourceType: "",
    category: "",
    content: ""
  })

  const handleCategorize = async () => {
    if (!formData.title) {
      toast({ title: "Title Required", description: "Please enter a title to get AI suggestions.", variant: "destructive" })
      return
    }

    setIsCategorizing(true)
    try {
      const suggestions = await categorizeResource({
        title: formData.title,
        content: formData.content || "An engineering academic resource."
      })
      
      setFormData(prev => ({
        ...prev,
        ...suggestions
      }))
      
      toast({ title: "Suggestions Applied", description: "AI has filled in the categorization for you." })
    } catch (error) {
      console.error(error)
      toast({ title: "Categorization Failed", description: "Could not get suggestions. Please fill manually.", variant: "destructive" })
    } finally {
      setIsCategorizing(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsUploading(true)
    
    // Simulate multi-stage upload progress as per PRD
    setUploadProgress(30)
    await new Promise(r => setTimeout(r, 800))
    setUploadProgress(60)
    await new Promise(r => setTimeout(r, 800))
    setUploadProgress(100)
    await new Promise(r => setTimeout(r, 400))
    
    setIsSuccess(true)
    setIsUploading(false)
  }

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container mx-auto p-4 flex items-center justify-center h-[80vh]">
          <Card className="max-w-md w-full text-center">
            <CardContent className="pt-10 space-y-6">
              <div className="mx-auto w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <CheckCircle2 className="h-10 w-10 text-primary" />
              </div>
              <div className="space-y-2">
                <CardTitle className="text-2xl font-headline">Upload Successful!</CardTitle>
                <CardDescription>Your resource has been submitted for admin review. You'll be notified once it's approved.</CardDescription>
              </div>
              <div className="flex flex-col gap-2">
                <Button onClick={() => router.push("/resources")}>Go to Resource Hub</Button>
                <Button variant="outline" onClick={() => { setIsSuccess(false); setFormData({ title: "", subject: "", department: "", year: "", semester: "", resourceType: "", category: "", content: "" }); setUploadProgress(0) }}>Upload Another</Button>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto p-4 md:p-8">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold font-headline text-primary">Upload Resource</h1>
            <p className="text-muted-foreground">Share your knowledge with the community. All uploads are reviewed by admins.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl font-headline">Basic Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">Resource Title</Label>
                  <div className="flex gap-2">
                    <Input 
                      id="title" 
                      placeholder="e.g. Data Structures Mid-Sem Notes 2024" 
                      value={formData.title}
                      onChange={e => setFormData(prev => ({ ...prev, title: e.target.value }))}
                      required
                    />
                    <Button 
                      type="button" 
                      variant="outline" 
                      className="shrink-0 border-primary text-primary hover:bg-primary/5"
                      onClick={handleCategorize}
                      disabled={isCategorizing || !formData.title}
                    >
                      {isCategorizing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4 mr-2" />}
                      {isCategorizing ? "" : "AI Magic"}
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="content">Brief Content Summary (Optional)</Label>
                  <Textarea 
                    id="content" 
                    placeholder="Provide a short description to help AI categorization..." 
                    className="min-h-[100px]"
                    value={formData.content}
                    onChange={e => setFormData(prev => ({ ...prev, content: e.target.value }))}
                  />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-xl font-headline">Categorization</CardTitle>
                <CardDescription>These fields help others find your resource.</CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label>Department</Label>
                  <Select value={formData.department} onValueChange={v => setFormData(prev => ({...prev, department: v}))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Department" />
                    </SelectTrigger>
                    <SelectContent>
                      {['Computer Science', 'Electronics and Communication', 'Chemical Engineering', 'Mechanical Engineering', 'Electrical Engineering', 'Civil Engineering'].map(d => (
                        <SelectItem key={d} value={d}>{d}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Academic Year</Label>
                  <Select value={formData.year} onValueChange={v => setFormData(prev => ({...prev, year: v}))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Year" />
                    </SelectTrigger>
                    <SelectContent>
                      {['1', '2', '3', '4'].map(y => (
                        <SelectItem key={y} value={y}>Year {y}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Semester</Label>
                  <Select value={formData.semester} onValueChange={v => setFormData(prev => ({...prev, semester: v}))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Semester" />
                    </SelectTrigger>
                    <SelectContent>
                      {['1', '2', '3', '4', '5', '6', '7', '8'].map(s => (
                        <SelectItem key={s} value={s}>Semester {s}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Resource Type</Label>
                  <Select value={formData.resourceType} onValueChange={v => setFormData(prev => ({...prev, resourceType: v}))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Type" />
                    </SelectTrigger>
                    <SelectContent>
                      {['MST Paper', 'End Sem Paper', 'Notes', 'Lab Files'].map(t => (
                        <SelectItem key={t} value={t}>{t}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Subject</Label>
                  <Input 
                    placeholder="e.g. Thermodynamics" 
                    value={formData.subject}
                    onChange={e => setFormData(prev => ({ ...prev, subject: e.target.value }))}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Category</Label>
                  <Select value={formData.category} onValueChange={v => setFormData(prev => ({...prev, category: v}))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select Category" />
                    </SelectTrigger>
                    <SelectContent>
                      {['Study Material', 'Lecture Notes', 'Resource Pack', 'Textbook', 'Lab Guide', 'Slides'].map(c => (
                        <SelectItem key={c} value={c}>{c}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Card className="border-dashed border-2 bg-secondary/10">
              <CardContent className="p-10 flex flex-col items-center justify-center text-center space-y-4">
                <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Upload className="h-6 w-6 text-primary" />
                </div>
                <div className="space-y-1">
                  <p className="font-bold">Drag and drop your files here</p>
                  <p className="text-sm text-muted-foreground">PDF, JPG, PNG, DOCX, PPTX allowed (Max 100MB)</p>
                </div>
                <Button type="button" variant="outline">Browse Files</Button>
              </CardContent>
            </Card>

            <div className="space-y-4">
              {isUploading && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm font-medium">
                    <span>Uploading your knowledge...</span>
                    <span>{uploadProgress}%</span>
                  </div>
                  <Progress value={uploadProgress} className="h-2" />
                </div>
              )}
              <div className="flex gap-4">
                <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90" disabled={isUploading}>
                  {isUploading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <FileText className="h-4 w-4 mr-2" />}
                  Submit for Review
                </Button>
                <Button type="button" variant="ghost" onClick={() => router.back()} disabled={isUploading}>Cancel</Button>
              </div>
            </div>
          </form>
        </div>
      </main>
    </div>
  )
}