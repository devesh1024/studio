import { Navbar } from "@/components/layout/Navbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Info } from "lucide-react"

export default function DonatePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto p-4 md:p-8 flex flex-col items-center justify-center min-h-[70vh] space-y-8">
        <Card className="max-w-md w-full text-center">
          <CardHeader className="flex flex-col items-center">
            <Info className="h-12 w-12 text-muted-foreground mb-4" />
            <CardTitle className="font-headline text-2xl">Page Not Available</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              The donation system is currently not active. Please visit the <a href="/dashboard" className="text-primary hover:underline">Dashboard</a> to explore our academic resources and community support systems.
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
