'use client';

import React, { useState } from 'react';
import { useTheme } from '@/design-system/hooks/useTheme';
import { Button, Input, Card, Box, Container, Flex } from '@/design-system/components';
import { 
  Sparkles, Plus, Send, AlertCircle, CheckCircle, 
  Settings, User, Lock, Mail, HelpCircle 
} from 'lucide-react';

export default function DesignSystemDemoPage() {
  const { theme, setTheme } = useTheme();
  const [inputVal, setInputVal] = useState('');
  const [btnLoading, setBtnLoading] = useState(false);

  const toggleLoading = () => {
    setBtnLoading(true);
    setTimeout(() => setBtnLoading(false), 2000);
  };

  return (
    <div className="p-6 md:p-8 space-y-8 max-w-[1600px] mx-auto animate-in fade-in duration-300">
      
      {/* 1. Header & Theme Switcher */}
      <Card variant="accent" padding="md" className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-black tracking-tight text-[var(--ds-text-primary)]">
            Design System Showcase
          </h1>
          <p className="text-xs text-[var(--ds-text-muted)] font-medium">
            Enterprise-grade, layered styling system with Figma parity, strict contracts, and runtime white-label themes.
          </p>
        </div>

        {/* Dynamic theme buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-bold text-[var(--ds-text-muted)] uppercase tracking-wider mr-2">
            Active Theme: <span className="text-[var(--ds-color-primary)] font-black">{theme}</span>
          </span>
          <Button 
            variant={theme === 'light' ? 'primary' : 'secondary'} 
            size="sm" 
            onClick={() => setTheme('light')}
          >
            Light Mode
          </Button>
          <Button 
            variant={theme === 'dark' ? 'primary' : 'secondary'} 
            size="sm" 
            onClick={() => setTheme('dark')}
          >
            Dark Mode
          </Button>
          <Button 
            variant={theme === 'brandA' ? 'primary' : 'secondary'} 
            size="sm" 
            onClick={() => setTheme('brandA')}
          >
            Brand A (Teal)
          </Button>
          <Button 
            variant={theme === 'brandB' ? 'primary' : 'secondary'} 
            size="sm" 
            onClick={() => setTheme('brandB')}
          >
            Brand B (Indigo)
          </Button>
        </div>
      </Card>

      {/* Main Showcase Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* 2. Button Showcase */}
        <Card variant="default" padding="lg" className="space-y-6">
          <div className="border-b border-[var(--ds-border-subtle)] pb-4">
            <h2 className="text-md font-bold text-[var(--ds-text-primary)] uppercase tracking-wider">Button Variations</h2>
            <p className="text-xxs text-[var(--ds-text-muted)] mt-1">CVA Style Contract: Variant styles & Size scale</p>
          </div>

          <div className="space-y-4">
            {/* Variants */}
            <div className="space-y-2">
              <span className="text-[9px] font-bold text-[var(--ds-text-muted)] uppercase tracking-widest block">Variants</span>
              <div className="flex flex-wrap gap-3">
                <Button variant="primary">Primary Button</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="success">Success</Button>
                <Button variant="danger">Danger Option</Button>
              </div>
            </div>

            {/* Sizes */}
            <div className="space-y-2">
              <span className="text-[9px] font-bold text-[var(--ds-text-muted)] uppercase tracking-widest block">Sizes</span>
              <div className="flex flex-wrap items-center gap-3">
                <Button size="sm" variant="primary">Small (sm)</Button>
                <Button size="md" variant="primary">Medium (md)</Button>
                <Button size="lg" variant="primary">Large (lg)</Button>
              </div>
            </div>

            {/* States & Icons */}
            <div className="space-y-2">
              <span className="text-[9px] font-bold text-[var(--ds-text-muted)] uppercase tracking-widest block">States, Icons & Interactions</span>
              <div className="flex flex-wrap items-center gap-3">
                <Button 
                  variant="primary" 
                  icon={<Plus className="w-3.5 h-3.5" />}
                >
                  Icon Left
                </Button>
                <Button 
                  variant="secondary" 
                  icon={<Send className="w-3.5 h-3.5" />} 
                  iconPosition="right"
                >
                  Icon Right
                </Button>
                <Button 
                  variant="primary" 
                  loading={btnLoading} 
                  onClick={toggleLoading}
                >
                  {btnLoading ? 'Processing...' : 'Click to Load'}
                </Button>
                <Button variant="primary" disabled>
                  Disabled
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* 3. Input Showcase */}
        <Card variant="default" padding="lg" className="space-y-6">
          <div className="border-b border-[var(--ds-border-subtle)] pb-4">
            <h2 className="text-md font-bold text-[var(--ds-text-primary)] uppercase tracking-wider">Input Fields & Feedback</h2>
            <p className="text-xxs text-[var(--ds-text-muted)] mt-1">CVA Style Contract: Size scales, ARIA validation messages</p>
          </div>

          <div className="space-y-4">
            {/* Input states */}
            <Input 
              labelText="Username" 
              placeholder="Enter your username" 
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
            />

            <Input 
              labelText="Email Address" 
              placeholder="john.doe@example.com" 
              state="success"
              errorText="Valid email format checked" 
            />

            <Input 
              labelText="Password" 
              type="password"
              placeholder="••••••••" 
              state="error"
              errorText="Password must be at least 8 characters long" 
            />

            {/* Input Sizes */}
            <div className="space-y-2">
              <span className="text-[9px] font-bold text-[var(--ds-text-muted)] uppercase tracking-widest block">Sizes</span>
              <div className="space-y-3">
                <Input size="sm" placeholder="Small input field (sm)" />
                <Input size="md" placeholder="Medium input field (md)" />
                <Input size="lg" placeholder="Large input field (lg)" />
              </div>
            </div>
          </div>
        </Card>

        {/* 4. Card Showcase */}
        <Card variant="default" padding="lg" className="space-y-6 lg:col-span-2">
          <div className="border-b border-[var(--ds-border-subtle)] pb-4">
            <h2 className="text-md font-bold text-[var(--ds-text-primary)] uppercase tracking-wider">Card Structural Blocks</h2>
            <p className="text-xxs text-[var(--ds-text-muted)] mt-1">CVA Style Contract: Flat, borders, shadows, and spacing rules</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            
            <Card variant="default" padding="sm" className="space-y-2">
              <span className="text-xxs font-bold text-[var(--ds-text-muted)] uppercase">Default Card</span>
              <p className="text-xs text-[var(--ds-text-primary)]">Soft Apple-style shadow, border details, hover transformations.</p>
            </Card>

            <Card variant="flat" padding="sm" className="space-y-2">
              <span className="text-xxs font-bold text-[var(--ds-text-muted)] uppercase">Flat Card</span>
              <p className="text-xs text-[var(--ds-text-primary)]">No shadow block, perfect for embedded grid sections.</p>
            </Card>

            <Card variant="outline" padding="sm" className="space-y-2">
              <span className="text-xxs font-bold text-[var(--ds-text-muted)] uppercase">Outline Card</span>
              <p className="text-xs text-[var(--ds-text-primary)]">Double-bordered boundaries. Clean and high contrast.</p>
            </Card>

            <Card variant="accent" padding="sm" className="space-y-2">
              <span className="text-xxs font-bold text-[var(--ds-text-muted)] uppercase">Left Accent Card</span>
              <p className="text-xs text-[var(--ds-text-primary)]">Colored indicator stripe matching the active theme's primary key.</p>
            </Card>

          </div>
        </Card>

        {/* 5. Box Primitive Layout Showcase */}
        <Card variant="default" padding="lg" className="space-y-6 lg:col-span-2">
          <div className="border-b border-[var(--ds-border-subtle)] pb-4">
            <h2 className="text-md font-bold text-[var(--ds-text-primary)] uppercase tracking-wider">Polymorphic & Responsive Box Primitive</h2>
            <p className="text-xxs text-[var(--ds-text-muted)] mt-1">High-performance layout block mapping responsive design tokens</p>
          </div>

          <div className="space-y-6">
            {/* Spacing & Responsive Demo */}
            <div className="space-y-2">
              <span className="text-[9px] font-bold text-[var(--ds-text-muted)] uppercase tracking-widest block">Responsive Spacing & Styling</span>
              <Box 
                bg="accent"
                color="accent"
                p={{ base: 'xs', sm: 'md', md: 'lg' }}
                rounded="md"
                border={true}
                className="transition-all duration-300"
              >
                <p className="text-xs font-semibold">
                  This Box dynamically changes padding based on viewport breakpoint!
                </p>
                <p className="text-xxs opacity-80 mt-1">
                  Padding: base (0.25rem) → sm (0.5rem) → md (1rem)
                </p>
              </Box>
            </div>

            {/* Polymorphism Demo */}
            <div className="space-y-2">
              <span className="text-[9px] font-bold text-[var(--ds-text-muted)] uppercase tracking-widest block">Polymorphism (Custom HTML Element Types)</span>
              <div className="flex flex-wrap gap-4">
                <Box as="section" bg="surface" border="subtle" p="sm" rounded="sm" className="w-64">
                  <span className="text-[10px] font-bold block mb-1">Rendered as a &lt;section&gt;</span>
                  <p className="text-xxs text-[var(--ds-text-muted)]">Inspected DOM structure shows semantic element selection.</p>
                </Box>
                
                <Box as="button" bg="primary" color="white" px="md" py="sm" rounded="full" className="font-semibold text-xs shadow-md active:scale-95 transition-transform">
                  Rendered as a &lt;button&gt;
                </Box>

                <Box asChild bg="muted" p="sm" rounded="sm">
                  <a href="#test" className="text-xs text-[var(--ds-color-primary)] font-bold hover:underline block">
                    Rendered as a Next.js Link / Anchor (using asChild)
                  </a>
                </Box>
              </div>
            </div>

            {/* Flex & Grid Layout Demo */}
            <div className="space-y-2">
              <span className="text-[9px] font-bold text-[var(--ds-text-muted)] uppercase tracking-widest block">Flexbox & Grid Composability</span>
              <Box display="grid" gridTemplateColumns={{ base: 1, md: 3 }} gap="md">
                <Box display="flex" flexDirection="col" alignItems="center" justifyContent="center" bg="muted" p="md" rounded="md" border="subtle">
                  <span className="text-[10px] font-bold text-[var(--ds-text-primary)]">Col 1 (Flex Column)</span>
                  <p className="text-xxs text-[var(--ds-text-muted)] text-center mt-1">Perfect horizontal alignment</p>
                </Box>
                <Box display="flex" flexDirection="row" alignItems="center" justifyContent="between" bg="muted" p="md" rounded="md" border="subtle">
                  <span className="text-[10px] font-bold text-[var(--ds-text-primary)]">Col 2 (Flex Row)</span>
                  <span className="bg-[var(--ds-bg-primary)] text-white text-[9px] px-1.5 py-0.5 rounded-full font-bold">End Badge</span>
                </Box>
                <Box bg="muted" p="md" rounded="md" border="subtle" zIndex={10} shadow="surface">
                  <span className="text-[10px] font-bold text-[var(--ds-text-primary)]">Col 3 (Z-Indexed/Shadow)</span>
                  <p className="text-xxs text-[var(--ds-text-muted)] mt-1">Z-index 10 & surface shadow</p>
                </Box>
              </Box>
            </div>
          </div>
        </Card>

        {/* 6. Container Primitive Layout Showcase */}
        <Card variant="default" padding="lg" className="space-y-6 lg:col-span-2">
          <div className="border-b border-[var(--ds-border-subtle)] pb-4">
            <h2 className="text-md font-bold text-[var(--ds-text-primary)] uppercase tracking-wider">Polymorphic & Responsive Container Primitive</h2>
            <p className="text-xxs text-[var(--ds-text-muted)] mt-1">Centered layout boundaries ensuring consistent content widths and paddings</p>
          </div>

          <div className="space-y-6">
            {/* Sizing & Constraints Demo */}
            <div className="space-y-2">
              <span className="text-[9px] font-bold text-[var(--ds-text-muted)] uppercase tracking-widest block">Sizes and Width Constraints</span>
              <div className="space-y-3">
                <Container size="sm" padding="sm" debug={true} className="rounded py-2">
                  <span className="text-[10px] font-bold block">Size: sm (max-w: 640px)</span>
                  <p className="text-xxs opacity-85">Perfect for narrow reader screens or forms.</p>
                </Container>
                <Container size="md" padding="sm" debug={true} className="rounded py-2">
                  <span className="text-[10px] font-bold block">Size: md (max-w: 768px)</span>
                  <p className="text-xxs opacity-85">Standard constraint for medium panels.</p>
                </Container>
                <Container size="lg" padding="sm" debug={true} className="rounded py-2">
                  <span className="text-[10px] font-bold block">Size: lg (max-w: 1024px)</span>
                  <p className="text-xxs opacity-85">Ideal for standard web content layouts.</p>
                </Container>
              </div>
            </div>

            {/* Fluid and Center Content Demo */}
            <div className="space-y-2">
              <span className="text-[9px] font-bold text-[var(--ds-text-muted)] uppercase tracking-widest block">Fluid Layout & Center Content Mode</span>
              <div className="space-y-4">
                <Container fluid padding="md" debug={true} className="rounded py-3">
                  <span className="text-[10px] font-bold block">Fluid Container (width: 100%)</span>
                  <p className="text-xxs opacity-85">Spans full screen width with md container padding (24px).</p>
                </Container>

                <Container size="md" padding="md" centerContent={true} debug={true} className="rounded min-h-[120px]">
                  <span className="text-[10px] font-bold block">Centered Hero Box</span>
                  <p className="text-xxs opacity-85 mt-1 max-w-[280px]">
                    This container vertically and horizontally aligns child text automatically.
                  </p>
                </Container>
              </div>
            </div>

            {/* Polymorphic Custom Tags Demo */}
            <div className="space-y-2">
              <span className="text-[9px] font-bold text-[var(--ds-text-muted)] uppercase tracking-widest block">Semantic Polymorphism (as & asChild)</span>
              <div className="flex flex-wrap gap-4">
                <Container as="main" size="xs" padding="sm" debug={true} className="rounded py-2 w-64">
                  <span className="text-[10px] font-bold block mb-1">Renders as a &lt;main&gt;</span>
                  <p className="text-xxs opacity-85">Ensures accessible screen reader landmarks.</p>
                </Container>

                <Container asChild size="xs" padding="sm" debug={true}>
                  <section className="rounded py-2 w-64">
                    <span className="text-[10px] font-bold block mb-1">Renders as a &lt;section&gt; (asChild delegation)</span>
                    <p className="text-xxs opacity-85">Applies container constraints directly to child element.</p>
                  </section>
                </Container>
              </div>
            </div>
          </div>
        </Card>

        {/* 7. Flex Primitive Layout Showcase */}
        <Card variant="default" padding="lg" className="space-y-6 lg:col-span-2">
          <div className="border-b border-[var(--ds-border-subtle)] pb-4">
            <h2 className="text-md font-bold text-[var(--ds-text-primary)] uppercase tracking-wider">Polymorphic & Responsive Flex Primitive</h2>
            <p className="text-xxs text-[var(--ds-text-muted)] mt-1">High-performance layout block composed directly on top of Box with shorthand alignment and direction controls</p>
          </div>

          <div className="space-y-6">
            {/* Shorthand Alignment & Gap */}
            <div className="space-y-2">
              <span className="text-[9px] font-bold text-[var(--ds-text-muted)] uppercase tracking-widest block">Shorthand Direction, Alignment, and Gap Tokens</span>
              <Flex 
                direction="row"
                align="center"
                justify="between"
                gap="md"
                bg="muted"
                p="md"
                rounded="md"
                border={true}
              >
                <div className="space-y-1">
                  <span className="text-xs font-bold text-[var(--ds-text-primary)]">Left Content Group</span>
                  <p className="text-xxs text-[var(--ds-text-muted)]">Aligned center with row direction</p>
                </div>
                <Flex gap="sm" align="center">
                  <Button size="sm" variant="secondary">Cancel</Button>
                  <Button size="sm" variant="primary">Confirm Action</Button>
                </Flex>
              </Flex>
            </div>

            {/* Responsive Direction Demo */}
            <div className="space-y-2">
              <span className="text-[9px] font-bold text-[var(--ds-text-muted)] uppercase tracking-widest block">Responsive Direction (base: column, md: row)</span>
              <Flex 
                direction={{ base: 'column', md: 'row' }}
                gap="md"
                bg="surface"
                p="md"
                rounded="md"
                border="subtle"
              >
                <Box bg="muted" p="sm" rounded="sm" border="subtle" className="flex-1 text-center">
                  <span className="text-[10px] font-bold text-[var(--ds-text-primary)]">Flexible Box 1</span>
                  <p className="text-xxs text-[var(--ds-text-muted)] mt-1">Responsive width allocation</p>
                </Box>
                <Box bg="muted" p="sm" rounded="sm" border="subtle" className="flex-1 text-center">
                  <span className="text-[10px] font-bold text-[var(--ds-text-primary)]">Flexible Box 2</span>
                  <p className="text-xxs text-[var(--ds-text-muted)] mt-1">Adapts dynamically on screen resize</p>
                </Box>
                <Box bg="muted" p="sm" rounded="sm" border="subtle" className="flex-1 text-center">
                  <span className="text-[10px] font-bold text-[var(--ds-text-primary)]">Flexible Box 3</span>
                  <p className="text-xxs text-[var(--ds-text-muted)] mt-1">Row layout on medium viewports</p>
                </Box>
              </Flex>
            </div>

            {/* Polymorphism & Custom Tags */}
            <div className="space-y-2">
              <span className="text-[9px] font-bold text-[var(--ds-text-muted)] uppercase tracking-widest block">Polymorphism (as section / inline flex)</span>
              <div className="flex flex-wrap gap-4">
                <Flex as="section" direction="column" gap="xs" bg="accent" p="sm" rounded="sm" className="w-64 border border-[var(--ds-border-accent)]">
                  <span className="text-[10px] font-bold text-[var(--ds-text-accent)]">as="section" tag</span>
                  <p className="text-xxs text-[var(--ds-text-accent)] opacity-90">Renders as a semantic HTML5 section with flex column layout.</p>
                </Flex>

                <Flex inline direction="row" align="center" gap="sm" bg="success" p="sm" rounded="full" className="px-4">
                  <div className="w-2 h-2 rounded-full bg-[var(--ds-color-success)] animate-pulse" />
                  <span className="text-xs font-bold text-[var(--ds-text-success)]">inline-flex status badge</span>
                </Flex>
              </div>
            </div>
          </div>
        </Card>

      </div>
    </div>
  );
}
