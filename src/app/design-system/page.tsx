"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Navbar from "@/components/navigation/Navbar";
import { Check, AlertCircle, Info, Sparkles, X, Loader2, Hash } from "lucide-react";
import { TagSelector } from "@/modules/taxonomy-system/components/TagSelector";
import { Tag } from "@/modules/taxonomy-system/domain/tag.model";

export default function DesignSystemPage() {
  const [availableTags, setAvailableTags] = useState<Tag[]>([
    { id: "1", name: "Artificial Intelligence", slug: "artificial-intelligence", usageCount: 12, createdAt: new Date() },
    { id: "2", name: "Next.js 16", slug: "nextjs-16", usageCount: 8, createdAt: new Date() },
    { id: "3", name: "Drizzle ORM", slug: "drizzle-orm", usageCount: 15, createdAt: new Date() },
    { id: "4", name: "PostgreSQL", slug: "postgresql", usageCount: 22, createdAt: new Date() },
    { id: "5", name: "SaaS Boilerplate", slug: "saas-boilerplate", usageCount: 5, createdAt: new Date() },
    { id: "6", name: "Tailwind CSS", slug: "tailwind-css", usageCount: 33, createdAt: new Date() },
  ]);
  const [selectedTags, setSelectedTags] = useState<Tag[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTags = availableTags.filter(tag => 
    tag.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
    !selectedTags.some(selected => selected.id === tag.id)
  );

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleSelect = (tag: Tag) => {
    setSelectedTags([...selectedTags, tag]);
  };

  const handleRemove = (tagId: string) => {
    setSelectedTags(selectedTags.filter(t => t.id !== tagId));
  };

  const handleCreate = (name: string) => {
    const newTag: Tag = {
      id: Math.random().toString(),
      name,
      slug: name.toLowerCase().replace(/\s+/g, "-"),
      usageCount: 0,
      createdAt: new Date()
    };
    setAvailableTags([...availableTags, newTag]);
    setSelectedTags([...selectedTags, newTag]);
  };
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <main className="container mx-auto px-6 py-32 space-y-24 max-w-5xl">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold tracking-tight text-foreground">Design System</h1>
          <p className="text-lg text-muted-foreground">
            A comprehensive overview of our UI components and styling.
          </p>
        </div>

        {/* Buttons Section */}
        <section className="space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold tracking-tight border-b pb-2">Buttons</h2>
            <p className="text-sm text-muted-foreground">Interactive elements for user actions.</p>
          </div>
          
          <div className="space-y-8 p-6 border rounded-xl bg-card/10">
            {/* Variants */}
            <div className="space-y-3">
              <h3 className="text-xs font-mono text-muted-foreground uppercase tracking-widest">Variants</h3>
              <div className="flex flex-wrap gap-4 items-center">
                <Button>Default</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="destructive">Destructive</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="link">Link</Button>
                <Button variant="premium">Premium Action</Button>
              </div>
            </div>

            {/* Sizes */}
            <div className="space-y-3">
              <h3 className="text-xs font-mono text-muted-foreground uppercase tracking-widest">Sizes</h3>
              <div className="flex flex-wrap gap-4 items-center">
                <Button size="xs">Extra Small</Button>
                <Button size="sm">Small</Button>
                <Button size="default">Default</Button>
                <Button size="lg">Large</Button>
              </div>
            </div>

            {/* Icon Sizes */}
            <div className="space-y-3">
              <h3 className="text-xs font-mono text-muted-foreground uppercase tracking-widest">Icon Sizes</h3>
              <div className="flex flex-wrap gap-4 items-center">
                <Button size="icon-xs" variant="outline"><Check /></Button>
                <Button size="icon-sm" variant="outline"><Check /></Button>
                <Button size="icon" variant="outline"><Check /></Button>
                <Button size="icon-lg" variant="outline"><Check /></Button>
              </div>
            </div>

            {/* States & Composition */}
            <div className="space-y-3">
              <h3 className="text-xs font-mono text-muted-foreground uppercase tracking-widest">States & Composition</h3>
              <div className="flex flex-wrap gap-4 items-center">
                <Button disabled>
                  <Loader2 className="animate-spin" />
                  Processing...
                </Button>
                <Button>
                  <Sparkles />
                  Generate
                </Button>
                <Button>
                  Confirmed
                  <Check />
                </Button>
              </div>
            </div>

            {/* Custom Colors */}
            <div className="space-y-3">
              <h3 className="text-xs font-mono text-muted-foreground uppercase tracking-widest">Custom Colors</h3>
              <div className="flex flex-wrap gap-4 items-center">
                <Button customBgColor="#10b981" customColor="#ffffff">Emerald</Button>
                <Button customBgColor="#f59e0b" customColor="#000000">Amber</Button>
                <Button customBgColor="#ec4899" customColor="#ffffff">Pink</Button>
              </div>
            </div>
          </div>
        </section>

        {/* Inputs Section */}
        <section className="space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold tracking-tight border-b pb-2">Inputs</h2>
            <p className="text-sm text-muted-foreground">Form controls for data entry.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-2xl">
            <div className="space-y-3">
              <label className="text-sm font-medium">Default Input</label>
              <Input type="text" placeholder="Enter some text..." />
            </div>
            <div className="space-y-3">
              <label className="text-sm font-medium">Email Input</label>
              <Input type="email" placeholder="hello@example.com" />
            </div>
            <div className="space-y-3">
              <label className="text-sm font-medium">Password Input</label>
              <Input type="password" placeholder="••••••••" />
            </div>
            <div className="space-y-3">
              <label className="text-sm font-medium">Disabled Input</label>
              <Input type="text" placeholder="Not allowed" disabled />
            </div>
          </div>
        </section>

        {/* Badges Section */}
        <section className="space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold tracking-tight border-b pb-2">Badges</h2>
            <p className="text-sm text-muted-foreground">Small status indicators and tags.</p>
          </div>
          
          <div className="space-y-6 p-6 border rounded-xl bg-card/10">
            <div className="space-y-3">
              <h3 className="text-xs font-mono text-muted-foreground uppercase tracking-widest">Without Icon</h3>
              <div className="flex flex-wrap gap-4">
                <Badge>Default</Badge>
                <Badge variant="secondary">Secondary</Badge>
                <Badge variant="outline">Outline</Badge>
                <Badge variant="destructive">Destructive</Badge>
                <Badge variant="success">Success</Badge>
                <Badge variant="warning">Warning</Badge>
                <Badge variant="info">Info</Badge>
                <Badge variant="premium">Premium</Badge>
                <Badge variant="ghost">Ghost</Badge>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-mono text-muted-foreground uppercase tracking-widest">With Icon</h3>
              <div className="flex flex-wrap gap-4">
                <Badge icon={<Check />}>Default</Badge>
                <Badge variant="secondary" icon={<Info />}>Secondary</Badge>
                <Badge variant="outline" icon={<AlertCircle />}>Outline</Badge>
                <Badge variant="destructive" icon={<X />}>Destructive</Badge>
                <Badge variant="success" icon={<Check />}>Success</Badge>
                <Badge variant="warning" icon={<AlertCircle />}>Warning</Badge>
                <Badge variant="info" icon={<Info />}>Info</Badge>
                <Badge variant="premium" icon={<Sparkles />}>Premium</Badge>
                <Badge variant="ghost" icon={<AlertCircle />}>Ghost</Badge>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-mono text-muted-foreground uppercase tracking-widest">With Icon (Trailing)</h3>
              <div className="flex flex-wrap gap-4">
                <Badge icon={<Check />} iconPlacement="right">Default</Badge>
                <Badge variant="secondary" icon={<Info />} iconPlacement="right">Secondary</Badge>
                <Badge variant="outline" icon={<AlertCircle />} iconPlacement="right">Outline</Badge>
                <Badge variant="destructive" icon={<X />} iconPlacement="right">Destructive</Badge>
                <Badge variant="success" icon={<Check />} iconPlacement="right">Success</Badge>
                <Badge variant="warning" icon={<AlertCircle />} iconPlacement="right">Warning</Badge>
                <Badge variant="info" icon={<Info />} iconPlacement="right">Info</Badge>
                <Badge variant="premium" icon={<Sparkles />} iconPlacement="right">Premium</Badge>
                <Badge variant="ghost" icon={<AlertCircle />} iconPlacement="right">Ghost</Badge>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-mono text-muted-foreground uppercase tracking-widest">Icon Sizes</h3>
              <div className="flex flex-wrap gap-4 items-center">
                <Badge variant="outline" icon={<AlertCircle />} iconSize="xs">Size XS</Badge>
                <Badge variant="outline" icon={<AlertCircle />} iconSize="sm">Size SM (Default)</Badge>
                <Badge variant="outline" icon={<AlertCircle />} iconSize="md">Size MD</Badge>
                <Badge variant="outline" icon={<AlertCircle />} iconSize="lg">Size LG</Badge>
                <Badge variant="outline" icon={<AlertCircle />} iconSize="xl">Size XL</Badge>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-mono text-muted-foreground uppercase tracking-widest">Custom Colors</h3>
              <div className="flex flex-wrap gap-4 items-center">
                <Badge customColor="#ec4899">Brand Pink</Badge>
                <Badge customColor="#8b5cf6" icon={<Sparkles />}>Royal Purple</Badge>
                <Badge customColor="#14b8a6" icon={<Check />} iconPlacement="right">Teal Check</Badge>
                <Badge customColor="#f59e0b" customBgColor="#fef3c7" className="text-amber-600">Solid Custom</Badge>
              </div>
            </div>
          </div>
        </section>

        {/* Cards Section */}
        <section className="space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold tracking-tight border-b pb-2">Cards</h2>
            <p className="text-sm text-muted-foreground">Containers for grouped content.</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <Card>
              <CardHeader>
                <CardTitle>Enterprise Plan</CardTitle>
                <CardDescription>Advanced features for scaling teams.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Includes everything in Pro, plus custom integrations, priority support, and unlimited credits.
                </p>
              </CardContent>
              <CardFooter className="flex justify-between">
                <Button variant="outline">Learn More</Button>
                <Button>Upgrade</Button>
              </CardFooter>
            </Card>

            <Card className="border-primary/50 shadow-[0_0_20px_rgba(94,106,210,0.1)]">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>System Active</CardTitle>
                  <Badge>Status: Online</Badge>
                </div>
                <CardDescription>Neural cluster synchronization complete.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-24 rounded-lg bg-secondary/50 border border-border flex items-center justify-center">
                  <span className="text-xs text-muted-foreground font-mono">Visualization Area</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full">Initialize</Button>
              </CardFooter>
            </Card>
          </div>
        </section>

        {/* Accordions Section */}
        <section className="space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold tracking-tight border-b pb-2">Accordions</h2>
            <p className="text-sm text-muted-foreground">Vertically stacked set of interactive headings.</p>
          </div>
          
          <div className="max-w-2xl">
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>Is it accessible?</AccordionTrigger>
                <AccordionContent>
                  Yes. It adheres to the WAI-ARIA design pattern and is fully accessible to keyboard and screen reader users.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>Is it styled?</AccordionTrigger>
                <AccordionContent>
                  Yes. It comes with our completely custom "Enterprise" glassmorphic aesthetic out of the box.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>Is it animated?</AccordionTrigger>
                <AccordionContent>
                  Yes. It's animated with smooth CSS transitions on height, rotation, and opacity to provide a seamless feel.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>

        {/* Taxonomy Tag Selector Section */}
        <section className="space-y-8">
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold tracking-tight border-b pb-2 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              Taxonomy Tag Selector
            </h2>
            <p className="text-sm text-muted-foreground">
              Enterprise-grade, accessibility-first (WAI-ARIA) tag selection input with dynamic slugging, custom validations, and color mapping.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-start">
            {/* Interactive Demo Component */}
            <Card className="border-primary/20 bg-card/20 backdrop-blur-sm shadow-xl">
              <CardHeader>
                <CardTitle className="text-base font-medium flex items-center justify-between">
                  <span>Interactive Playground</span>
                  <Badge variant="premium">A11y Compliant</Badge>
                </CardTitle>
                <CardDescription>
                  Try searching existing tags, using keyboard arrows to navigate the listbox, or creating new tags dynamically.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Select Tags</label>
                  <TagSelector
                    tags={filteredTags}
                    selectedTags={selectedTags}
                    onSearch={handleSearch}
                    onSelect={handleSelect}
                    onRemove={handleRemove}
                    onCreate={handleCreate}
                    maxLimit={5}
                  />
                </div>
              </CardContent>
              <CardFooter className="bg-secondary/20 rounded-b-xl border-t px-6 py-4 flex flex-col items-start gap-2">
                <span className="text-xs font-medium text-muted-foreground font-mono">Selected State Data:</span>
                <pre className="text-[10px] bg-background/50 border rounded p-3 w-full font-mono text-foreground overflow-x-auto max-h-32">
                  {JSON.stringify(selectedTags.map(t => ({ id: t.id, name: t.name, slug: t.slug })), null, 2)}
                </pre>
              </CardFooter>
            </Card>

            {/* Documentation / Highlights */}
            <div className="space-y-6">
              <div className="p-5 rounded-xl border border-border/80 bg-card/10 space-y-3">
                <h4 className="text-sm font-semibold flex items-center gap-2 text-foreground">
                  <Check className="h-4 w-4 text-emerald-500" />
                  Keyboard Accessibility (WAI-ARIA)
                </h4>
                <ul className="text-xs space-y-2 text-muted-foreground list-disc list-inside pl-1">
                  <li><code className="text-primary font-mono font-medium">ArrowDown</code> / <code className="text-primary font-mono font-medium">ArrowUp</code> cycles through active tag search results.</li>
                  <li><code className="text-primary font-mono font-medium">Enter</code> selects the active option or triggers tag creation.</li>
                  <li><code className="text-primary font-mono font-medium">Escape</code> collapses the active listbox instantly.</li>
                  <li>Focus cycles smoothly without breaking accessibility outline wrappers.</li>
                </ul>
              </div>

              <div className="p-5 rounded-xl border border-border/80 bg-card/10 space-y-3">
                <h4 className="text-sm font-semibold flex items-center gap-2 text-foreground">
                  <Sparkles className="h-4 w-4 text-purple-500" />
                  Robust Input Validations
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Back-end models utilize <strong>Zod schemas</strong> and custom translation adapters (supporting dynamic locale maps) to trigger real-time visual alerts if tag entries exceed quota limits, contain duplicate values, or bypass schema length boundaries.
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}
