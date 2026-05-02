import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { HandHelping, Library, Briefcase, Users, Heart, ArrowRight, CheckCircle2 } from "lucide-react"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export default function LandingPage() {
  const heroImg = PlaceHolderImages.find(img => img.id === "hero-students")

  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-16 flex items-center border-b">
        <Link className="flex items-center justify-center gap-2" href="/">
          <HandHelping className="h-6 w-6 text-primary" />
          <span className="font-headline text-xl font-bold text-primary">The Helping Society</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="/resources">Resources</Link>
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="/opportunities">Opportunities</Link>
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="/donate">Donate</Link>
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="/login">Login</Link>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-background">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                    Empowering Engineering Communities through <span className="text-primary">Shared Knowledge</span>
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl font-body">
                    A single verified space for students, alumni, and faculty to share resources, discover opportunities, and offer peer support.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Link href="/signup">
                    <Button size="lg" className="bg-primary hover:bg-primary/90">Join the Society</Button>
                  </Link>
                  <Link href="/login">
                    <Button size="lg" variant="outline">Member Login</Button>
                  </Link>
                </div>
              </div>
              <div className="relative aspect-video lg:aspect-square overflow-hidden rounded-2xl border bg-muted shadow-2xl">
                {heroImg && (
                  <Image
                    src={heroImg.imageUrl}
                    alt={heroImg.description}
                    fill
                    className="object-cover"
                    data-ai-hint={heroImg.imageHint}
                  />
                )}
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-secondary/30">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Everything You Need to Succeed</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  The Helping Society streamlines your academic and professional journey with tools built by students, for students.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-6 py-12 lg:grid-cols-3 lg:gap-12">
              <div className="flex flex-col items-center space-y-4 text-center">
                <div className="p-4 bg-primary/10 rounded-full">
                  <Library className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold font-headline">Resource Hub</h3>
                <p className="text-muted-foreground">Access verified lecture notes, past papers, and lab manuals organized by branch and year.</p>
              </div>
              <div className="flex flex-col items-center space-y-4 text-center">
                <div className="p-4 bg-accent/10 rounded-full">
                  <Briefcase className="h-8 w-8 text-accent" />
                </div>
                <h3 className="text-xl font-bold font-headline">Career Pipeline</h3>
                <p className="text-muted-foreground">Discover internships, hackathons, and mentorship roles curated by alumni and faculty.</p>
              </div>
              <div className="flex flex-col items-center space-y-4 text-center">
                <div className="p-4 bg-primary/10 rounded-full">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold font-headline">Verified Community</h3>
                <p className="text-muted-foreground">Connect with real peers in a safe, moderated environment scoped to your college identity.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="grid gap-10 lg:grid-cols-2">
              <div className="flex flex-col justify-center space-y-4">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">The Peer-to-Peer Support Layer</h2>
                <p className="text-muted-foreground md:text-lg">
                  Engineering can be tough. We provide a structured, dignified channel to ask for help—whether it's academic assistance, financial aid, or emergency support.
                </p>
                <ul className="space-y-3">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                    <span>Urgent support for emergency funds or medical needs.</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                    <span>Anonymous request options for sensitive situations.</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                    <span>Tracked resolution from submission to completion.</span>
                  </li>
                </ul>
                <div className="pt-4">
                  <Link href="/support">
                    <Button className="gap-2">Learn More about Support <ArrowRight className="h-4 w-4" /></Button>
                  </Link>
                </div>
              </div>
              <div className="bg-accent rounded-2xl p-8 flex flex-col justify-center text-white space-y-6">
                <Heart className="h-12 w-12" />
                <h3 className="text-3xl font-bold font-headline">Building a Stronger Future Together</h3>
                <p className="text-white/90 text-lg">
                  Our donation fund channels contributions directly into student grants and textbook subsidies. Help us ensure every student has the tools they need to succeed.
                </p>
                <Link href="/donate">
                  <Button variant="secondary" size="lg" className="w-fit">View Donation Fund</Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="w-full border-t py-6 bg-background">
        <div className="container px-4 md:px-6 mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <HandHelping className="h-5 w-5 text-primary" />
            <span className="font-headline font-bold text-primary">The Helping Society</span>
          </div>
          <p className="text-sm text-muted-foreground">© 2026 The Helping Society. All rights reserved.</p>
          <nav className="flex gap-4 sm:gap-6">
            <Link className="text-xs hover:underline underline-offset-4" href="#">Terms of Service</Link>
            <Link className="text-xs hover:underline underline-offset-4" href="#">Privacy</Link>
          </nav>
        </div>
      </footer>
    </div>
  )
}