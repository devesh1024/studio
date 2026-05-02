import { Navbar } from "@/components/layout/Navbar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, BookOpen, GraduationCap, AlertTriangle } from "lucide-react"

export default function DonatePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto p-4 md:p-8 flex flex-col items-center justify-center min-h-[70vh] space-y-8">
        <div className="text-center space-y-4 max-w-2xl">
          <Badge variant="secondary" className="bg-accent/10 text-accent border-accent/20 px-4 py-1 text-sm font-medium">Coming Soon</Badge>
          <h1 className="text-4xl md:text-6xl font-bold font-headline text-primary">Support Our Community</h1>
          <p className="text-muted-foreground text-lg md:text-xl">
            We're building a transparent, direct-impact donation system to help engineering students overcome financial hurdles.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
          <Card className="text-center p-6 border-dashed opacity-75">
            <CardHeader>
              <BookOpen className="h-10 w-10 text-primary mx-auto mb-2" />
              <CardTitle className="font-headline">Textbook Grants</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Helping students access essential reading materials without the financial burden.</p>
            </CardContent>
          </Card>
          <Card className="text-center p-6 border-dashed opacity-75">
            <CardHeader>
              <AlertTriangle className="h-10 w-10 text-accent mx-auto mb-2" />
              <CardTitle className="font-headline">Emergency Aid</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">A quick-response fund for medical emergencies and critical student welfare needs.</p>
            </CardContent>
          </Card>
          <Card className="text-center p-6 border-dashed opacity-75">
            <CardHeader>
              <GraduationCap className="h-10 w-10 text-primary mx-auto mb-2" />
              <CardTitle className="font-headline">Scholarships</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Merit-based financial awards to recognize and support academic excellence.</p>
            </CardContent>
          </Card>
        </div>

        <div className="bg-secondary/30 rounded-2xl p-8 max-w-2xl text-center space-y-4 border">
          <Heart className="h-8 w-8 text-accent mx-auto" />
          <h2 className="text-xl font-bold font-headline">Stay Notified</h2>
          <p className="text-muted-foreground">
            We're currently integrating Stripe to ensure secure and seamless transactions. Follow our community hub for the official launch announcement.
          </p>
        </div>
      </main>
    </div>
  )
}