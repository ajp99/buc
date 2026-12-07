import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, Phone } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { Blob, type BlobTone } from "@/components/site/blob";
import { Illustration, ILLUSTRATIONS } from "@/components/site/illustration";
import { PageBanner } from "@/components/site/page-banner";
import { SectionBand, SectionHeading } from "@/components/site/section-band";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { isPublicMode } from "@/lib/site-mode";

export const metadata: Metadata = { title: "Design system", robots: { index: false } };

const SWATCHES = [
  ["Primary · indigo", "bg-primary", "#4F46E5"],
  ["Primary soft", "bg-primary-soft", "#EEF2FF"],
  ["Sun", "bg-sun", "#FACC15"],
  ["Coral", "bg-coral", "#FB7185"],
  ["Teal", "bg-teal", "#14B8A6"],
  ["Leaf", "bg-leaf", "#22C55E"],
  ["Sky", "bg-sky", "#38BDF8"],
  ["WhatsApp", "bg-whatsapp", "#15803D"],
  ["Text", "bg-foreground", "#1E1B4B"],
  ["Muted text", "bg-muted-foreground", "#5B5B76"],
  ["Border", "bg-border", "#E4E4EF"],
] as const;

const TONES: BlobTone[] = ["sun", "coral", "teal", "leaf", "sky", "primary"];

export default function DesignSystemPage() {
  if (isPublicMode()) notFound();

  return (
    <main>
      <SectionBand className="grid gap-4">
        <Logo lang="en" />
        <Logo lang="hi" />
        <h1 className="text-4xl">Design system · Phase 1 sign-off</h1>
        <p className="max-w-2xl text-muted-foreground">
          Bright & playful theme: indigo primary, sunny accents, Poppins headings, Hind body, 16px cards, pill buttons.
        </p>
      </SectionBand>

      <SectionBand tint="primary">
        <SectionHeading eyebrow="Tokens" title="Colors" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
          {SWATCHES.map(([name, cls, hex]) => (
            <div key={name} className="overflow-hidden rounded-2xl bg-background ring-1 ring-border">
              <div className={`h-16 ${cls}`} />
              <div className="p-3 text-sm">
                <p className="font-semibold">{name}</p>
                <p className="text-muted-foreground">{hex}</p>
              </div>
            </div>
          ))}
        </div>
      </SectionBand>

      <SectionBand>
        <SectionHeading eyebrow="Tokens" title="Typography" />
        <div className="grid gap-4">
          <p className="font-heading text-5xl font-bold">Poppins 700 · बेहतर पढ़ाई</p>
          <p className="font-heading text-3xl font-semibold">Poppins 600 · Strong basics for Std 5–10</p>
          <p className="text-lg">Hind 400 body text. हिंद 400 में हिंदी पाठ भी उतना ही साफ़ दिखता है। The quick brown fox jumps over the lazy dog.</p>
          <p className="text-lg font-semibold">Hind 600 emphasis · ज़रूरी जानकारी</p>
          <p className="text-sm text-muted-foreground">Small muted text · छोटा पाठ</p>
        </div>
      </SectionBand>

      <SectionBand tint="sun">
        <SectionHeading eyebrow="Components" title="Buttons" intro="Pill shaped, 44px+ tap height, press bounce." />
        <div className="flex flex-wrap items-center gap-3">
          <Button>Book free demo</Button>
          <Button variant="sunny">Sunny</Button>
          <Button variant="whatsapp">WhatsApp us</Button>
          <Button variant="outline"><Phone /> Call us</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="link">Text link <ArrowRight /></Button>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <Button size="lg">Large</Button>
          <Button>Default</Button>
          <Button size="sm">Small</Button>
          <Button size="icon" aria-label="Call"><Phone /></Button>
          <Button disabled>Disabled</Button>
        </div>
      </SectionBand>

      <SectionBand>
        <SectionHeading eyebrow="Components" title="Badges, chips, form fields" />
        <div className="flex flex-wrap gap-2">
          <Badge>Default</Badge>
          <Badge variant="sun">Admissions open</Badge>
          <Badge variant="coral">Few seats</Badge>
          <Badge variant="teal">Holiday</Badge>
          <Badge variant="leaf">Paid</Badge>
          <Badge variant="sky">Event</Badge>
          <Badge variant="destructive">Overdue</Badge>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Chip active>All</Chip>
          <Chip>Maths</Chip>
          <Chip>Science</Chip>
          <Chip>English</Chip>
        </div>
        <div className="mt-6 grid max-w-sm gap-2">
          <Label htmlFor="demo-input">Student name</Label>
          <Input id="demo-input" placeholder="Type here" />
        </div>
      </SectionBand>

      <SectionBand tint="teal">
        <SectionHeading eyebrow="Components" title="Cards" />
        <div className="grid gap-4 sm:grid-cols-3">
          {(["Std 6", "Std 8", "Std 10"] as const).map((s, i) => (
            <Card key={s} className="lift">
              <CardHeader>
                <span className={`grid size-12 place-content-center rounded-2xl ${["bg-sun-soft", "bg-coral-soft", "bg-sky-soft"][i]}`}>
                  <BookOpen className="text-primary" />
                </span>
                <CardTitle className="mt-2 text-lg">{s}</CardTitle>
                <CardDescription>Maths · Science · English</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="link" className="px-0">Learn more <ArrowRight /></Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </SectionBand>

      <PageBanner
        title="Inner page banner"
        intro="Every inner public page starts like this: breadcrumb, title, one-line intro, illustration on a blob."
        crumbs={[{ label: "Home", href: "/" }, { label: "Courses", href: "/dev/ui" }, { label: "Std 6" }]}
        illustration="courses"
        crumbsLabel="Breadcrumb"
      />

      <SectionBand>
        <SectionHeading eyebrow="Decor" title="Blob tones" />
        <div className="grid grid-cols-3 gap-4 sm:grid-cols-6">
          {TONES.map((t) => (
            <div key={t} className="grid justify-items-center gap-1 text-sm">
              <Blob tone={t} className="size-24" />
              {t}
            </div>
          ))}
        </div>
      </SectionBand>

      <SectionBand tint="primary">
        <SectionHeading eyebrow="Assets" title="Illustrations (unDraw)" intro="All 17 Phase 1 scenes on rotating blob tones." />
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
          {ILLUSTRATIONS.map((name, i) => (
            <figure key={name} className="grid gap-2 rounded-2xl bg-background p-4 ring-1 ring-border">
              <Illustration name={name} tone={TONES[i % TONES.length]} className="aspect-[4/3]" />
              <figcaption className="text-center text-sm font-semibold">{name}</figcaption>
            </figure>
          ))}
        </div>
      </SectionBand>
    </main>
  );
}
