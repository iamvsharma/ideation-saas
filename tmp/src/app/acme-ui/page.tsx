'use client';

import React, { useState } from 'react';
import {
  Sparkles, Send, Layers, Play, Check, Copy,
  Laptop, Smartphone, Tablet, FileCode, Sliders, Eye, RefreshCw,
  Github, MessageSquare, X, Shield, Rocket, Palette, Zap,
  Grid, HelpCircle, ArrowRight, Share2, Info
} from 'lucide-react';
import { PageSidebar, ThemeColor } from './components/PageSidebar';

const STACK_BADGES = [
  { name: 'Next.js', iconColor: 'text-black dark:text-white', bgColor: 'bg-zinc-100 dark:bg-zinc-800' },
  { name: 'Remix', iconColor: 'text-indigo-500', bgColor: 'bg-zinc-100 dark:bg-zinc-800' },
  { name: 'Vite', iconColor: 'text-yellow-500', bgColor: 'bg-zinc-100 dark:bg-zinc-800' },
  { name: 'React', iconColor: 'text-cyan-500', bgColor: 'bg-zinc-100 dark:bg-zinc-800' },
  { name: 'Tailwind CSS', iconColor: 'text-sky-400', bgColor: 'bg-zinc-100 dark:bg-zinc-800' },
  { name: 'shadcn/ui', iconColor: 'text-zinc-900 dark:text-zinc-100', bgColor: 'bg-zinc-100 dark:bg-zinc-800' },
  { name: 'Radix UI', iconColor: 'text-indigo-400', bgColor: 'bg-zinc-100 dark:bg-zinc-800' },
  { name: 'TypeScript', iconColor: 'text-blue-500', bgColor: 'bg-zinc-100 dark:bg-zinc-800' },
  { name: 'ESLint', iconColor: 'text-purple-600', bgColor: 'bg-zinc-100 dark:bg-zinc-800' },
  { name: 'Prettier', iconColor: 'text-pink-500', bgColor: 'bg-zinc-100 dark:bg-zinc-800' }
];

const COLOR_BG_MAP = {
  indigo: 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-600/10 dark:bg-indigo-500 dark:hover:bg-indigo-600',
  emerald: 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/10 dark:bg-emerald-500 dark:hover:bg-emerald-600',
  amber: 'bg-amber-500 hover:bg-amber-600 shadow-amber-500/10 dark:bg-amber-500 dark:hover:bg-amber-600',
  rose: 'bg-rose-600 hover:bg-rose-700 shadow-rose-600/10 dark:bg-rose-500 dark:hover:bg-rose-600',
  violet: 'bg-violet-600 hover:bg-violet-700 shadow-violet-600/10 dark:bg-violet-500 dark:hover:bg-violet-600',
  teal: 'bg-teal-600 hover:bg-teal-700 shadow-teal-600/10 dark:bg-teal-500 dark:hover:bg-teal-600'
};

const COLOR_TEXT_MAP = {
  indigo: 'text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300',
  emerald: 'text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300',
  amber: 'text-amber-600 hover:text-amber-700 dark:text-amber-400 dark:hover:text-amber-300',
  rose: 'text-rose-600 hover:text-rose-700 dark:text-rose-400 dark:hover:text-rose-300',
  violet: 'text-violet-600 hover:text-violet-700 dark:text-violet-400 dark:hover:text-violet-300',
  teal: 'text-teal-600 hover:text-teal-700 dark:text-teal-400 dark:hover:text-teal-300'
};

const COLOR_DOT_MAP = {
  indigo: 'bg-indigo-500',
  emerald: 'bg-emerald-500',
  amber: 'bg-amber-500',
  rose: 'bg-rose-500',
  violet: 'bg-violet-500',
  teal: 'bg-teal-500'
};

const COLOR_TINT_MAP = {
  indigo: 'bg-indigo-50/50 dark:bg-indigo-950/10 border-indigo-200 dark:border-indigo-900/30',
  emerald: 'bg-emerald-50/50 dark:bg-emerald-950/10 border-emerald-200 dark:border-emerald-900/30',
  amber: 'bg-amber-50/50 dark:bg-amber-950/10 border-amber-200 dark:border-amber-900/30',
  rose: 'bg-rose-50/50 dark:bg-rose-950/10 border-rose-200 dark:border-rose-900/30',
  violet: 'bg-violet-50/50 dark:bg-violet-950/10 border-violet-200 dark:border-violet-900/30',
  teal: 'bg-teal-50/50 dark:bg-teal-950/10 border-teal-200 dark:border-teal-900/30'
};

const COLOR_HOVER_BORDER_MAP = {
  indigo: 'hover:border-indigo-400 hover:text-indigo-600 dark:hover:border-indigo-500 dark:hover:text-indigo-400',
  emerald: 'hover:border-emerald-400 hover:text-emerald-600 dark:hover:border-emerald-500 dark:hover:text-emerald-400',
  amber: 'hover:border-amber-400 hover:text-amber-600 dark:hover:border-amber-500 dark:hover:text-amber-400',
  rose: 'hover:border-rose-400 hover:text-rose-600 dark:hover:border-rose-500 dark:hover:text-rose-400',
  violet: 'hover:border-violet-400 hover:text-violet-600 dark:hover:border-violet-500 dark:hover:text-violet-400',
  teal: 'hover:border-teal-400 hover:text-teal-600 dark:hover:border-teal-500 dark:hover:text-teal-400'
};

const getSpaceValue = (token: string | undefined) => {
  if (!token) return undefined;

  const spacingMap: Record<string, string> = {
    '0': '0px',
    '0.5': '2px',
    '1': '4px',
    '1.5': '6px',
    '2': '8px',
    '2.5': '10px',
    '3': '12px',
    '4': '16px',
    '5': '20px',
    '6': '24px',
    '8': '32px',
    '10': '40px',
    '12': '48px',
    '16': '64px',
    '20': '80px',
    '24': '96px',
    '32': '128px',
    '40': '160px',
    '48': '192px',
    '56': '224px',
    '64': '256px'
  };

  if (spacingMap[token]) return spacingMap[token];
  if (/[a-zA-Z%]/.test(token)) return token;
  const num = parseFloat(token);
  if (!isNaN(num)) {
    if (num <= 16) return `${num * 4}px`;
    return `${num}px`;
  }
  return token;
};

const mapSpacingStyles = (attrs: Record<string, string>) => {
  const style: React.CSSProperties = {};

  const getAttr = (...keys: string[]) => {
    for (const key of keys) {
      if (attrs[key] !== undefined) return attrs[key];
      const lowerKey = key.toLowerCase();
      for (const k in attrs) {
        const normalizedK = k.toLowerCase().replace(/[^a-z0-9]/g, '');
        if (normalizedK === lowerKey) return attrs[k];
      }
    }
    return undefined;
  };

  const mVal = getAttr('m', 'margin');
  if (mVal !== undefined) style.margin = getSpaceValue(mVal);

  const mtVal = getAttr('mt', 'marginTop', 'margin-top');
  if (mtVal !== undefined) style.marginTop = getSpaceValue(mtVal);

  const mbVal = getAttr('mb', 'marginBottom', 'margin-bottom');
  if (mbVal !== undefined) style.marginBottom = getSpaceValue(mbVal);

  const mlVal = getAttr('ml', 'marginLeft', 'margin-left');
  if (mlVal !== undefined) style.marginLeft = getSpaceValue(mlVal);

  const mrVal = getAttr('mr', 'marginRight', 'margin-right');
  if (mrVal !== undefined) style.marginRight = getSpaceValue(mrVal);

  const mxVal = getAttr('mx', 'marginX', 'margin-x', 'margin-horizontal', 'marginHorizontal');
  if (mxVal !== undefined) {
    const val = getSpaceValue(mxVal);
    style.marginLeft = val;
    style.marginRight = val;
  }

  const myVal = getAttr('my', 'marginY', 'margin-y', 'margin-vertical', 'marginVertical');
  if (myVal !== undefined) {
    const val = getSpaceValue(myVal);
    style.marginTop = val;
    style.marginBottom = val;
  }

  const pVal = getAttr('p', 'padding');
  if (pVal !== undefined) style.padding = getSpaceValue(pVal);

  const ptVal = getAttr('pt', 'paddingTop', 'padding-top');
  if (ptVal !== undefined) style.paddingTop = getSpaceValue(ptVal);

  const pbVal = getAttr('pb', 'paddingBottom', 'padding-bottom');
  if (pbVal !== undefined) style.paddingBottom = getSpaceValue(pbVal);

  const plVal = getAttr('pl', 'paddingLeft', 'padding-left');
  if (plVal !== undefined) style.paddingLeft = getSpaceValue(plVal);

  const prVal = getAttr('pr', 'paddingRight', 'padding-right');
  if (prVal !== undefined) style.paddingRight = getSpaceValue(prVal);

  const pxVal = getAttr('px', 'paddingX', 'padding-x', 'padding-horizontal', 'paddingHorizontal');
  if (pxVal !== undefined) {
    const val = getSpaceValue(pxVal);
    style.paddingLeft = val;
    style.paddingRight = val;
  }

  const pyVal = getAttr('py', 'paddingY', 'padding-y', 'padding-vertical', 'paddingVertical');
  if (pyVal !== undefined) {
    const val = getSpaceValue(pyVal);
    style.paddingTop = val;
    style.paddingBottom = val;
  }

  const maxWVal = getAttr('maxW', 'maxWidth', 'max-width');
  if (maxWVal !== undefined) {
    const maxWMap: Record<string, string> = {
      xs: '320px',
      sm: '384px',
      md: '448px',
      lg: '512px',
      xl: '576px',
      '2xl': '672px',
      full: '100%'
    };
    style.maxWidth = maxWMap[maxWVal] || getSpaceValue(maxWVal);
  }

  const alignVal = getAttr('align', 'textAlign', 'text-align');
  if (alignVal !== undefined) {
    style.textAlign = alignVal as any;
  }

  const colorVal = getAttr('color');
  if (colorVal !== undefined) {
    if (colorVal === 'muted') {
      style.color = '#71717a';
    } else if (colorVal.startsWith('#') || colorVal.startsWith('rgb') || colorVal.startsWith('hsl')) {
      style.color = colorVal;
    }
  }

  const sizeVal = getAttr('size', 'fontSize', 'font-size');
  if (sizeVal !== undefined) {
    const sizeMap: Record<string, string> = {
      xs: '12px',
      sm: '14px',
      md: '16px',
      lg: '18px',
      xl: '20px',
      '2xl': '24px',
      '3xl': '30px',
      '4xl': '36px'
    };
    style.fontSize = sizeMap[sizeVal] || getSpaceValue(sizeVal);
  }

  const weightVal = getAttr('weight', 'fontWeight', 'font-weight');
  if (weightVal !== undefined) {
    const weightMap: Record<string, string> = {
      light: '300',
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
      extrabold: '800'
    };
    style.fontWeight = weightMap[weightVal] || weightVal;
  }

  const radiusVal = getAttr('radius', 'rounded', 'borderRadius', 'border-radius');
  if (radiusVal !== undefined) {
    const radiusMap: Record<string, string> = {
      none: '0px',
      sm: '4px',
      md: '8px',
      lg: '12px',
      xl: '16px',
      '2xl': '20px',
      '3xl': '24px',
      full: '9999px'
    };
    style.borderRadius = radiusMap[radiusVal] || getSpaceValue(radiusVal);
  }

  return style;
};

interface JSXNode {
  type: string;
  props: Record<string, string>;
  children: Array<JSXNode | string>;
}

function parseJSX(codeStr: string): JSXNode | null {
  const returnMatch = codeStr.match(/return\s*\(\s*([\s\S]*?)\s*\)/);
  let jsxContent = returnMatch ? returnMatch[1].trim() : codeStr.trim();

  if (jsxContent.includes('export default') || jsxContent.includes('import ')) {
    const firstTagMatch = jsxContent.match(/<[A-Z_a-z][A-Za-z0-9_]*\b[\s\S]*/);
    if (firstTagMatch) {
      jsxContent = firstTagMatch[0];
    }
  }

  jsxContent = jsxContent.replace(/;+$/, '').trim();
  if (jsxContent.endsWith(')')) {
    jsxContent = jsxContent.slice(0, -1).trim();
  }

  let cleanJsx = jsxContent.replace(/\{\/\*[\s\S]*?\*\/\}/g, '').trim();
  let index = 0;

  function parseNode(): JSXNode | string | null {
    if (index >= cleanJsx.length) return null;

    if (cleanJsx[index] === '<') {
      if (cleanJsx[index + 1] === '/') {
        const closeEnd = cleanJsx.indexOf('>', index);
        if (closeEnd !== -1) {
          index = closeEnd + 1;
        }
        return null;
      }

      const tagEnd = cleanJsx.indexOf('>', index);
      if (tagEnd === -1) return null;

      const tagContent = cleanJsx.slice(index + 1, tagEnd).trim();
      const isSelfClosing = tagContent.endsWith('/');
      const cleanTagContent = isSelfClosing ? tagContent.slice(0, -1).trim() : tagContent;

      const spaceIdx = cleanTagContent.search(/\s/);
      const type = spaceIdx === -1 ? cleanTagContent : cleanTagContent.slice(0, spaceIdx);
      const attrsStr = spaceIdx === -1 ? '' : cleanTagContent.slice(spaceIdx).trim();

      const props: Record<string, string> = {};
      const attrRegex = /([a-zA-Z0-9_-]+)(?:\s*=\s*(?:["']([^"']*)["']|\{([^}]+)\}))?/g;
      let attrMatch;
      while ((attrMatch = attrRegex.exec(attrsStr)) !== null) {
        const key = attrMatch[1];
        let val = attrMatch[2] !== undefined ? attrMatch[2] : (attrMatch[3] !== undefined ? attrMatch[3] : 'true');
        props[key] = val.trim().replace(/^["']|["']$/g, '').trim();
      }

      index = tagEnd + 1;

      const children: Array<JSXNode | string> = [];
      if (!isSelfClosing) {
        const closingTag = `</${type}>`;
        while (index < cleanJsx.length) {
          if (cleanJsx.slice(index).trimStart().startsWith(closingTag)) {
            const closeStart = cleanJsx.indexOf(closingTag, index);
            index = closeStart + closingTag.length;
            break;
          }

          const nextCharIdx = cleanJsx.slice(index).search(/\S/);
          if (nextCharIdx !== -1) {
            index += nextCharIdx;
          }

          if (index >= cleanJsx.length) break;

          const child = parseNode();
          if (child !== null) {
            children.push(child);
          }
        }
      }

      return { type, props, children };
    } else {
      const nextTag = cleanJsx.indexOf('<', index);
      const textEnd = nextTag === -1 ? cleanJsx.length : nextTag;
      const text = cleanJsx.slice(index, textEnd).trim();
      index = textEnd;
      return text ? text.replace(/[{}`'"]/g, '') : null;
    }
  }

  const root = parseNode();
  return typeof root === 'object' ? root as JSXNode : null;
}

const parsePreviewState = (codeStr: string) => {
  const getTagAttrs = (tagName: string) => {
    const regex = new RegExp(`<${tagName}\\b([^>]*)>`);
    const match = codeStr.match(regex);
    if (!match) return null;

    const attrsStr = match[1];
    const attrs: Record<string, string> = {};
    const attrRegex = /([a-zA-Z0-9_-]+)(?:\s*=\s*(?:["']([^"']*)["']|\{([^}]+)\}))?/g;
    let attrMatch;
    while ((attrMatch = attrRegex.exec(attrsStr)) !== null) {
      const key = attrMatch[1];
      let val = attrMatch[2] !== undefined ? attrMatch[2] : (attrMatch[3] !== undefined ? attrMatch[3] : 'true');
      attrs[key] = val.trim().replace(/^["']|["']$/g, '').trim();
    }
    return attrs;
  };

  const rootNode = parseJSX(codeStr);

  const cardAttrs = getTagAttrs('Card') || {};
  const textAttrs = getTagAttrs('Text') || getTagAttrs('Heading') || {};
  const inputAttrs = getTagAttrs('Input') || {};
  const buttonAttrs = getTagAttrs('Button') || {};

  const textContentMatch = codeStr.match(/<(Text|Heading)[^>]*>([\s\S]*?)<\/Text|Heading>/) || codeStr.match(/<(Text|Heading)[^>]*>([\s\S]*?)<\/\1>/);
  const headerText = textContentMatch ? textContentMatch[2].replace(/[{}`'"]/g, '').trim() : 'Welcome to Acme UI';

  const buttonTextMatch = codeStr.match(/<Button[^>]*>([\s\S]*?)<\/Button>/);
  const buttonText = buttonTextMatch ? buttonTextMatch[1].replace(/[{}`'"]/g, '').trim() : 'Get Started';

  const cardStyle = mapSpacingStyles(cardAttrs);
  const textStyle = mapSpacingStyles(textAttrs);
  const inputStyle = mapSpacingStyles(inputAttrs);
  const buttonStyle = mapSpacingStyles(buttonAttrs);

  const isFullWidth = buttonAttrs.full === 'true' || (buttonAttrs.full as any) === true || (codeStr.includes('full') && !codeStr.includes('full={false}') && !codeStr.includes('full="false"'));
  const placeholder = inputAttrs.placeholder || 'Enter your email';

  return { rootNode, headerText, placeholder, buttonText, cardStyle, textStyle, inputStyle, buttonStyle, isFullWidth };
};

const renderPreviewNode = (
  node: JSXNode | string,
  index: number,
  themeColor: ThemeColor,
  themeRadius: 'none' | 'md' | 'full',
  themeSpacing: 'compact' | 'cozy' | 'roomy',
  isSubscribed: boolean,
  handleSubscribe: (e: React.FormEvent) => void,
  handleResetSubscribe: () => void,
  emailInput: string,
  setEmailInput: (val: string) => void,
  isSubmitting: boolean
): React.ReactNode => {
  if (typeof node === 'string') {
    return node;
  }

  const { type, props, children } = node;
  const style = mapSpacingStyles(props);

  const renderedChildren = children.map((child, i) =>
    renderPreviewNode(child, i, themeColor, themeRadius, themeSpacing, isSubscribed, handleSubscribe, handleResetSubscribe, emailInput, setEmailInput, isSubmitting)
  );



  switch (type) {
    case 'Card':
      const cardRadius = style.borderRadius || (themeRadius === 'full' ? '24px' : themeRadius === 'md' ? '12px' : '0px');
      const isCardPill = themeRadius === 'full' && !style.borderRadius;
      const defaultPadding = themeSpacing === 'compact' ? '16px' : themeSpacing === 'roomy' ? '32px' : '24px';
      const pillPaddingH = isCardPill ? '32px' : undefined;
      return (
        <div
          key={index}
          className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-md flex flex-col gap-4 relative overflow-hidden transition-all duration-300 w-full"
          style={{
            ...style,
            borderRadius: cardRadius,
            margin: style.margin !== undefined ? style.margin : '0 auto',
            padding: style.padding !== undefined ? style.padding : defaultPadding,
            paddingLeft: pillPaddingH || style.paddingLeft,
            paddingRight: pillPaddingH || style.paddingRight,
            maxWidth: style.maxWidth !== undefined ? style.maxWidth : '448px'
          }}
        >
          <div
            className="absolute top-0 left-0 w-full h-1 transition-all duration-300"
            style={{
              backgroundColor: themeColor === 'indigo' ? '#4f46e5' : themeColor === 'emerald' ? '#059669' : themeColor === 'amber' ? '#d97706' : '#dc2626'
            }}
          />
          {renderedChildren}
        </div>
      );

    case 'Heading':
    case 'Text':
      const isHeading = type === 'Heading';
      const size = props.size || (isHeading ? 'lg' : 'sm');
      const weight = props.weight || (isHeading ? 'semibold' : 'normal');

      const sizeClasses: Record<string, string> = {
        xs: 'text-xs',
        sm: 'text-sm',
        md: 'text-base',
        lg: 'text-lg',
        xl: 'text-xl',
        '2xl': 'text-2xl font-bold'
      };

      const weightClasses: Record<string, string> = {
        light: 'font-light',
        normal: 'font-normal',
        medium: 'font-medium',
        semibold: 'font-semibold',
        bold: 'font-bold',
        extrabold: 'font-extrabold'
      };

      return (
        <h4
          key={index}
          className={`${sizeClasses[size] || 'text-sm'} ${weightClasses[weight] || 'font-normal'} text-zinc-900 dark:text-zinc-200 transition-all duration-300`}
          style={style}
        >
          {renderedChildren}
        </h4>
      );

    case 'Input':
      const placeholder = props.placeholder || 'Enter your email';
      const inputRadius = style.borderRadius || (themeRadius === 'full' ? '9999px' : themeRadius === 'md' ? '8px' : '0px');
      const isInputPill = inputRadius === '9999px';
      return (
        <input
          key={index}
          type="email"
          required
          value={emailInput}
          onChange={(e) => setEmailInput(e.target.value)}
          placeholder={placeholder}
          className="w-full h-10 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 transition-all duration-300 focus:outline-hidden focus:ring-1 focus:ring-zinc-400 text-xs text-zinc-900 dark:text-zinc-150"
          style={{
            ...style,
            borderRadius: inputRadius,
            paddingLeft: isInputPill ? '20px' : '12px',
            paddingRight: isInputPill ? '20px' : '12px'
          }}
        />
      );

    case 'Button':
      const isFullWidth = props.full === 'true' || (props.full as any) === true || props.full === undefined;
      const buttonRadius = style.borderRadius || (themeRadius === 'full' ? '9999px' : themeRadius === 'md' ? '8px' : '0px');
      const isButtonPill = buttonRadius === '9999px';
      return (
        <button
          key={index}
          type="submit"
          className={`h-10 text-white text-xs font-semibold transition-all duration-300 hover:brightness-105 active:brightness-95 flex items-center justify-center ${isFullWidth ? 'w-full' : 'self-start'} ${COLOR_BG_MAP[themeColor]}`}
          style={{
            ...style,
            borderRadius: buttonRadius,
            paddingLeft: isButtonPill ? '28px' : '16px',
            paddingRight: isButtonPill ? '28px' : '16px'
          }}
        >
          {isSubmitting ? 'Verifying...' : renderedChildren}
        </button>
      );

    case 'Divider':
      return (
        <hr
          key={index}
          className="border-t border-zinc-200 dark:border-zinc-800 my-2 w-full"
          style={style}
        />
      );

    case 'Spacer':
      const heightVal = props.y || props.size || '16px';
      return (
        <div
          key={index}
          style={{ height: getSpaceValue(heightVal), ...style }}
        />
      );

    case '':
      return (
        <React.Fragment key={index}>
          {renderedChildren}
        </React.Fragment>
      );

    default:
      const TagName = (type.toLowerCase() === type) ? (type as any) : 'div';

      let layoutClasses = "";
      if (type === 'Stack') {
        layoutClasses = "flex flex-col gap-4";
      } else if (type === 'Flex') {
        layoutClasses = "flex gap-4 items-center";
      } else if (type === 'Inline') {
        layoutClasses = "flex flex-wrap gap-2 items-center";
      } else if (type === 'Container') {
        layoutClasses = "mx-auto w-full px-4";
      }

      return (
        <TagName
          key={index}
          className={`${layoutClasses} transition-all duration-300`}
          style={style}
        >
          {renderedChildren}
        </TagName>
      );
  }
};

export default function AcmeUIOverviewPage() {
  const [activeTab, setActiveTab] = useState<'code' | 'preview'>('code');
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [copiedCode, setCopiedCode] = useState(false);
  const [themeColor, setThemeColor] = useState<ThemeColor>('indigo');
  const [themeRadius, setThemeRadius] = useState<'none' | 'md' | 'full'>('md');
  const [themeSpacing, setThemeSpacing] = useState<'compact' | 'cozy' | 'roomy'>('cozy');
  const [emailInput, setEmailInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isExportOpen, setIsExportOpen] = useState(false);

  const sampleCode = `import { Button, Card, Input, Text } from '@acme-ui/react'

export default function App() {
  return (
    <Card p="6" maxW="md" mx="auto">
      <Text size="lg" weight="semibold">
        Welcome to Acme UI
      </Text>
      <Input placeholder="Enter your email" mt="4" />
      <Button mt="4" full>Get Started</Button>
    </Card>
  )
}`;

  const [editorCode, setEditorCode] = useState(sampleCode);
  const previewState = parsePreviewState(editorCode);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(editorCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubscribed(true);
    }, 1200);
  };

  const handleResetSubscribe = () => {
    setEmailInput('');
    setIsSubscribed(false);
  };

  return (
    <div className="flex-1 w-full flex items-stretch">
      <main className="flex-1 min-w-0 px-2 md:px-4 py-6 space-y-8">
        <div className="flex flex-col gap-6 border-b border-zinc-200 dark:border-zinc-800 pb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-zinc-950 to-zinc-800 dark:from-zinc-50 dark:to-zinc-300 bg-clip-text text-transparent">
              Introduction
            </h1>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => setIsShareOpen(true)}
                className="px-3.5 py-1.5 text-xs font-semibold border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-800 hover:border-zinc-300 rounded-lg transition-all flex items-center gap-1.5"
              >
                <Share2 className="w-3.5 h-3.5 text-zinc-400" />
                <span>Share</span>
              </button>
              <button
                onClick={() => setIsExportOpen(true)}
                className={`px-3.5 py-1.5 text-xs font-semibold text-white rounded-lg transition-all flex items-center gap-1.5 shadow-md ${COLOR_BG_MAP[themeColor]}`}
              >
                <FileCode className="w-3.5 h-3.5" />
                <span>Export Code</span>
              </button>
              <button
                onClick={() => {
                  const el = document.getElementById('playground');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="p-1.5 text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 border border-zinc-200 dark:border-zinc-800 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all"
                title="Scroll to playground"
              >
                <Play className="w-4 h-4 text-zinc-500 fill-current" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <h2 className="text-xl sm:text-2xl font-black tracking-tight bg-gradient-to-r from-indigo-600 via-violet-600 to-pink-500 bg-clip-text text-transparent leading-tight">
                Build faster. Scale smarter. Stay consistent.
              </h2>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed font-medium">
                This isn't just another component library — it’s a token-driven design system. Try toggling the spacing scales, colors, and border-radii on the right to see how tokens dynamically compile across multiple primitives in real time.
              </p>
              <div className="pt-2">
                <a
                  href="#playground"
                  className={`inline-flex items-center gap-1.5 text-xs font-bold transition-colors ${COLOR_TEXT_MAP[themeColor]}`}
                >
                  <span>Explore Interactive Sandbox</span>
                  <ArrowRight className="w-3.5 h-3.5 animate-bounce-horizontal" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-2xl p-5 shadow-xs grid grid-cols-1 md:grid-cols-12 gap-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none group-hover:scale-125 transition-all duration-700" />
              <div className="md:col-span-5 space-y-4 border-b md:border-b-0 md:border-r border-zinc-200 dark:border-zinc-800 pb-4 md:pb-0 md:pr-4 flex flex-col justify-center">
                <div className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 uppercase tracking-wider">Design Tokens</div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400">Accent Color</label>
                  <div className="flex items-center gap-2">
                    {[
                      { key: 'indigo', color: 'bg-indigo-600' },
                      { key: 'emerald', color: 'bg-emerald-600' },
                      { key: 'amber', color: 'bg-amber-500' },
                      { key: 'rose', color: 'bg-rose-600' }
                    ].map(c => (
                      <button
                        key={c.key}
                        onClick={() => setThemeColor(c.key as any)}
                        className={`w-6 h-6 rounded-full ${c.color} flex items-center justify-center text-white transition-all ${themeColor === c.key ? 'ring-2 ring-indigo-500 ring-offset-2 dark:ring-offset-zinc-900 scale-110 shadow-sm' : 'opacity-70 hover:opacity-100'}`}
                        aria-label={`Select ${c.key} theme`}
                      >
                        {themeColor === c.key && <Check className="w-3 h-3 stroke-[3]" />}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400">Border Radius</label>
                  <div className="flex rounded-lg p-0.5 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800">
                    {[
                      { key: 'none', label: 'Flat' },
                      { key: 'md', label: 'Rounded' },
                      { key: 'full', label: 'Pill' }
                    ].map(r => (
                      <button
                        key={r.key}
                        onClick={() => setThemeRadius(r.key as any)}
                        className={`flex-1 text-[10px] font-bold py-1 rounded-md transition-all ${themeRadius === r.key ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-xs' : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300'}`}
                      >
                        {r.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400">Spacing Scale</label>
                  <div className="flex rounded-lg p-0.5 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800">
                    {[
                      { key: 'compact', label: 'Compact' },
                      { key: 'cozy', label: 'Cozy' },
                      { key: 'roomy', label: 'Roomy' }
                    ].map(s => (
                      <button
                        key={s.key}
                        onClick={() => setThemeSpacing(s.key as any)}
                        className={`flex-1 text-[10px] font-bold py-1 rounded-md transition-all ${themeSpacing === s.key ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white shadow-xs' : 'text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300'}`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="md:col-span-7 flex flex-col justify-center">
                <div
                  className="border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950/40 shadow-inner flex flex-col transition-all duration-300"
                  style={{
                    borderRadius: themeRadius === 'none' ? '0px' : themeRadius === 'md' ? '12px' : '24px',
                    gap: themeSpacing === 'compact' ? '8px' : themeSpacing === 'cozy' ? '16px' : '24px',
                    paddingTop: themeSpacing === 'compact' ? '16px' : themeSpacing === 'cozy' ? '20px' : '28px',
                    paddingBottom: themeSpacing === 'compact' ? '16px' : themeSpacing === 'cozy' ? '20px' : '28px',
                    paddingLeft: themeRadius === 'full'
                      ? (themeSpacing === 'compact' ? '28px' : themeSpacing === 'cozy' ? '32px' : '40px')
                      : (themeSpacing === 'compact' ? '16px' : themeSpacing === 'cozy' ? '20px' : '28px'),
                    paddingRight: themeRadius === 'full'
                      ? (themeSpacing === 'compact' ? '28px' : themeSpacing === 'cozy' ? '32px' : '40px')
                      : (themeSpacing === 'compact' ? '16px' : themeSpacing === 'cozy' ? '20px' : '28px')
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="text-[9px] font-extrabold uppercase tracking-wider transition-all duration-300"
                      style={{
                        borderRadius: themeRadius === 'none' ? '0px' : themeRadius === 'md' ? '4px' : '9999px',
                        backgroundColor: themeColor === 'indigo' ? 'rgba(79, 70, 229, 0.1)' : themeColor === 'emerald' ? 'rgba(5, 150, 105, 0.1)' : themeColor === 'amber' ? 'rgba(217, 119, 6, 0.1)' : 'rgba(220, 38, 38, 0.1)',
                        color: themeColor === 'indigo' ? '#4f46e5' : themeColor === 'emerald' ? '#059669' : themeColor === 'amber' ? '#d97706' : '#dc2626',
                        paddingTop: '3px',
                        paddingBottom: '3px',
                        paddingLeft: themeRadius === 'full' ? '10px' : '8px',
                        paddingRight: themeRadius === 'full' ? '10px' : '8px'
                      }}
                    >
                      Active Token
                    </span>
                    <span className="text-[10px] text-zinc-400 dark:text-zinc-500 font-mono">v1.0.0</span>
                  </div>

                  <div className="space-y-1">
                    <h4 className="text-xs font-extrabold text-zinc-900 dark:text-zinc-100">Live Component Preview</h4>
                    <p className="text-[10px] text-zinc-500 leading-normal">This deck is updating its styles live based on selected CSS custom variables.</p>
                  </div>

                  <input
                    type="text"
                    readOnly
                    placeholder="Input styled with tokens..."
                    className="w-full h-8 text-[10px] bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 outline-hidden transition-all duration-300 text-zinc-600 dark:text-zinc-300"
                    style={{
                      borderRadius: themeRadius === 'none' ? '0px' : themeRadius === 'md' ? '6px' : '9999px',
                      paddingLeft: themeRadius === 'full' ? '18px' : '10px',
                      paddingRight: themeRadius === 'full' ? '18px' : '10px'
                    }}
                  />

                  <button
                    className="w-full h-8 text-[10px] font-bold text-white transition-all duration-300 hover:brightness-105 active:brightness-95 flex items-center justify-center gap-1.5 shadow-sm"
                    style={{
                      borderRadius: themeRadius === 'none' ? '0px' : themeRadius === 'md' ? '6px' : '9999px',
                      backgroundColor: themeColor === 'indigo' ? '#4f46e5' : themeColor === 'emerald' ? '#059669' : themeColor === 'amber' ? '#d97706' : '#dc2626',
                      paddingLeft: themeRadius === 'full' ? '24px' : '12px',
                      paddingRight: themeRadius === 'full' ? '24px' : '12px'
                    }}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Apply Theme</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-3xl mx-auto w-full">
          <div className="relative overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-tr from-indigo-50/50 via-white to-violet-50/30 dark:from-indigo-950/20 dark:via-zinc-900/60 dark:to-violet-950/10 p-6 md:p-8 flex flex-col md:flex-row items-center gap-8 shadow-xs">
            <div className="flex-1 space-y-4 text-left z-10">
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
                Build better UIs, faster
              </h2>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-md">
                Compose pre-built components or create your own. Designed to be flexible, accessible, and easy to customize.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => {
                    const el = document.getElementById('playground');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`px-4 py-2 text-xs font-semibold text-white rounded-xl transition-all flex items-center gap-1.5 shadow-md ${COLOR_BG_MAP[themeColor]}`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Open Playground</span>
                </button>
              </div>
            </div>
            <div className="w-full md:w-56 max-w-[240px] h-32 rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-white/70 dark:bg-zinc-900/80 p-4 flex flex-col gap-2 shadow-sm relative group overflow-hidden shrink-0">
              <div
                className="absolute top-0 right-0 w-24 h-24 rounded-full blur-2xl group-hover:scale-125 transition-all duration-700"
                style={{
                  backgroundColor: themeColor === 'indigo' ? 'rgba(79, 70, 229, 0.1)' : themeColor === 'emerald' ? 'rgba(5, 150, 105, 0.1)' : themeColor === 'amber' ? 'rgba(217, 119, 6, 0.1)' : 'rgba(220, 38, 38, 0.1)'
                }}
              />
              <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-2">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-red-400" />
                  <div className="w-2 h-2 rounded-full bg-yellow-400" />
                  <div className="w-2 h-2 rounded-full bg-green-400" />
                </div>
                <div className="w-12 h-2 bg-zinc-200 dark:bg-zinc-800 rounded" />
              </div>
              <div className="flex-1 flex flex-col gap-2 justify-center">
                <div className="w-full h-10 bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200/50 dark:border-zinc-800 rounded-md flex items-center justify-between px-2.5">
                  <div className="w-12 h-2 bg-zinc-300 dark:bg-zinc-700 rounded" />
                  <div
                    className="w-4 h-4 rounded transition-all duration-300"
                    style={{
                      backgroundColor: themeColor === 'indigo' ? '#4f46e5' : themeColor === 'emerald' ? '#059669' : themeColor === 'amber' ? '#d97706' : '#dc2626'
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <section id="why-acme" className="space-y-6 scroll-mt-20">
          <h3 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            Why Acme UI?
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-2xl flex flex-col gap-3 shadow-xs hover:border-zinc-300 dark:hover:border-zinc-700 transition-all">
              <div className="w-9 h-9 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-900/60 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                <Layers className="w-5 h-5" />
              </div>
              <h4 className="text-xs font-bold text-zinc-900 dark:text-zinc-100">Composable</h4>
              <p className="text-[10px] text-zinc-500 leading-relaxed">
                Built with composition in mind. Combine components to build anything.
              </p>
            </div>
            <div className="p-5 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-2xl flex flex-col gap-3 shadow-xs hover:border-zinc-300 dark:hover:border-zinc-700 transition-all">
              <div className="w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-100 dark:border-emerald-900/60 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                <Shield className="w-5 h-5" />
              </div>
              <h4 className="text-xs font-bold text-zinc-900 dark:text-zinc-100">Accessible</h4>
              <p className="text-[10px] text-zinc-500 leading-relaxed">
                WAI-ARIA compliant components that work for everyone.
              </p>
            </div>
            <div className="p-5 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-2xl flex flex-col gap-3 shadow-xs hover:border-zinc-300 dark:hover:border-zinc-700 transition-all">
              <div className="w-9 h-9 rounded-lg bg-sky-50 dark:bg-sky-950/60 border border-sky-100 dark:border-sky-900/60 flex items-center justify-center text-sky-600 dark:text-sky-400">
                <Sliders className="w-5 h-5" />
              </div>
              <h4 className="text-xs font-bold text-zinc-900 dark:text-zinc-100">Customizable</h4>
              <p className="text-[10px] text-zinc-500 leading-relaxed">
                Easily customize components with tokens and variants.
              </p>
            </div>
            <div className="p-5 border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-2xl flex flex-col gap-3 shadow-xs hover:border-zinc-300 dark:hover:border-zinc-700 transition-all">
              <div className="w-9 h-9 rounded-lg bg-amber-50 dark:bg-amber-950/60 border border-amber-100 dark:border-amber-900/60 flex items-center justify-center text-amber-600 dark:text-amber-400">
                <Rocket className="w-5 h-5" />
              </div>
              <h4 className="text-xs font-bold text-zinc-900 dark:text-zinc-100">Developer Friendly</h4>
              <p className="text-[10px] text-zinc-500 leading-relaxed">
                TypeScript first, well documented, and designed for DX.
              </p>
            </div>
          </div>
        </section>

        <section id="included" className="space-y-6 scroll-mt-20">
          <div className="space-y-1">
            <h3 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
              What's Included?
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Acme UI provides everything you need to build complete interfaces.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            <div className="p-4 border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-xl flex items-center gap-3">
              <div className="p-2 bg-indigo-50 dark:bg-indigo-950 rounded-lg text-indigo-600 dark:text-indigo-400">
                <Layers className="w-4 h-4" />
              </div>
              <div className="space-y-0.5">
                <div className="text-xs font-bold">60+</div>
                <div className="text-[10px] text-zinc-400 uppercase tracking-wider font-semibold">Components</div>
              </div>
            </div>
            <div className="p-4 border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-xl flex items-center gap-3">
              <div className="p-2 bg-emerald-50 dark:bg-emerald-950 rounded-lg text-emerald-600 dark:text-emerald-400">
                <Sliders className="w-4 h-4" />
              </div>
              <div className="space-y-0.5">
                <div className="text-xs font-bold">Fully</div>
                <div className="text-[10px] text-zinc-400 uppercase tracking-wider font-semibold">Customizable</div>
              </div>
            </div>
            <div className="p-4 border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-xl flex items-center gap-3">
              <div className="p-2 bg-sky-50 dark:bg-sky-950 rounded-lg text-sky-600 dark:text-sky-400">
                <Palette className="w-4 h-4" />
              </div>
              <div className="space-y-0.5">
                <div className="text-xs font-bold">Design</div>
                <div className="text-[10px] text-zinc-400 uppercase tracking-wider font-semibold">Tokens</div>
              </div>
            </div>
            <div className="p-4 border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-xl flex items-center gap-3">
              <div className="p-2 bg-amber-50 dark:bg-amber-950 rounded-lg text-amber-600 dark:text-amber-400">
                <FileCode className="w-4 h-4" />
              </div>
              <div className="space-y-0.5">
                <div className="text-xs font-bold">TypeScript</div>
                <div className="text-[10px] text-zinc-400 uppercase tracking-wider font-semibold">First</div>
              </div>
            </div>
            <div className="p-4 border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-xl flex items-center gap-3">
              <div className="p-2 bg-pink-50 dark:bg-pink-950 rounded-lg text-pink-600 dark:text-pink-400">
                <Smartphone className="w-4 h-4" />
              </div>
              <div className="space-y-0.5">
                <div className="text-xs font-bold">Responsive</div>
                <div className="text-[10px] text-zinc-400 uppercase tracking-wider font-semibold">Ready</div>
              </div>
            </div>
          </div>
        </section>

        <section id="stack" className="space-y-6 scroll-mt-20">
          <div className="space-y-1">
            <h3 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
              Works with your stack
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Use Acme UI with your favorite frameworks and tools.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {STACK_BADGES.map((badge) => (
              <div
                key={badge.name}
                className="px-3 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl flex items-center gap-2.5 text-xs font-semibold shadow-xs hover:border-zinc-300 dark:hover:border-zinc-700 transition-all cursor-pointer"
              >
                <span className={`w-2 h-2 rounded-full bg-current ${badge.iconColor}`} />
                <span className="text-zinc-700 dark:text-zinc-300">{badge.name}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="playground" className="space-y-6 scroll-mt-20">
          <div className="space-y-1">
            <h3 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
              Quick Example
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Import a component and start building.
            </p>
          </div>

          <div className="border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden shadow-xs">
            <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950 px-4 py-3 flex-wrap gap-3">
              <div className="flex items-center gap-1.5 p-1 bg-zinc-100 dark:bg-zinc-900/60 rounded-lg">
                <button
                  onClick={() => setActiveTab('code')}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${activeTab === 'code' ? 'bg-white dark:bg-zinc-800 shadow-xs text-zinc-900 dark:text-white' : 'text-zinc-500 hover:text-zinc-700'
                    }`}
                >
                  App.tsx
                </button>
                <button
                  onClick={() => setActiveTab('preview')}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${activeTab === 'preview' ? 'bg-white dark:bg-zinc-800 shadow-xs text-zinc-900 dark:text-white' : 'text-zinc-500 hover:text-zinc-700'
                    }`}
                >
                  Preview
                </button>
              </div>
              <div className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-900/60 p-0.5 rounded-lg">
                <button onClick={() => setPreviewDevice('desktop')} className={`p-1.5 rounded-md transition-all ${previewDevice === 'desktop' ? 'bg-white dark:bg-zinc-800 ' + COLOR_TEXT_MAP[themeColor] : 'text-zinc-400'}`}><Laptop className="w-4 h-4" /></button>
                <button onClick={() => setPreviewDevice('tablet')} className={`p-1.5 rounded-md transition-all ${previewDevice === 'tablet' ? 'bg-white dark:bg-zinc-800 ' + COLOR_TEXT_MAP[themeColor] : 'text-zinc-400'}`}><Tablet className="w-4 h-4" /></button>
                <button onClick={() => setPreviewDevice('mobile')} className={`p-1.5 rounded-md transition-all ${previewDevice === 'mobile' ? 'bg-white dark:bg-zinc-800 ' + COLOR_TEXT_MAP[themeColor] : 'text-zinc-400'}`}><Smartphone className="w-4 h-4" /></button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[340px] divide-y lg:divide-y-0 lg:divide-x divide-zinc-200 dark:divide-zinc-800">
              <div className={`p-4 bg-zinc-950 text-zinc-300 font-mono text-[11px] leading-relaxed relative flex-col justify-between ${activeTab === 'code' ? 'flex' : 'hidden lg:flex'}`}>
                <button
                  onClick={handleCopyCode}
                  className="absolute top-4 right-4 p-1.5 rounded-md border border-zinc-800 hover:border-zinc-700 bg-zinc-900 text-zinc-400 hover:text-white transition-colors"
                  title="Copy code"
                >
                  {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
                <div className="flex-1 flex gap-3 overflow-hidden min-h-[260px] pt-4">
                  {/* Line Numbers */}
                  <div className="flex flex-col text-right select-none font-mono text-[11px] text-zinc-700 pr-2.5 border-r border-zinc-900/60 leading-[1.6]">
                    {Array.from({ length: editorCode.split('\n').length }).map((_, i) => (
                      <div key={i} className="h-[18px]">{i + 1}</div>
                    ))}
                  </div>
                  {/* Interactive Textarea */}
                  <textarea
                    value={editorCode}
                    onChange={(e) => setEditorCode(e.target.value)}
                    className="flex-1 bg-transparent text-zinc-300 font-mono text-[11.5px] leading-[1.55] resize-none outline-hidden border-0 focus:ring-0 p-0 overflow-y-auto"
                    spellCheck={false}
                  />
                </div>

                {/* Status Bar */}
                <div className="text-[10px] text-zinc-500 font-semibold select-none flex items-center justify-between pt-2 border-t border-zinc-900 mt-2 shrink-0">
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
                    <span>Live Interactive Editor: Edit code, watch preview update.</span>
                  </div>
                  <span className="font-mono text-zinc-655">UTF-8</span>
                </div>
              </div>

              <div className={`p-6 bg-zinc-50/30 dark:bg-zinc-900/30 flex items-center justify-center ${activeTab === 'preview' ? 'flex' : 'hidden lg:flex'}`}>
                <div className="w-full" style={{ maxWidth: previewDevice === 'mobile' ? '340px' : previewDevice === 'tablet' ? '480px' : '100%' }}>
                  {!isSubscribed ? (
                    <form onSubmit={handleSubscribe} className="w-full">
                      {previewState.rootNode ? (
                        renderPreviewNode(
                          previewState.rootNode,
                          0,
                          themeColor,
                          themeRadius,
                          themeSpacing,
                          isSubscribed,
                          handleSubscribe,
                          handleResetSubscribe,
                          emailInput,
                          setEmailInput,
                          isSubmitting
                        )
                      ) : (
                        <div className="text-zinc-400 text-xs italic p-4 text-center">
                          Unable to render preview. Please check your JSX structure.
                        </div>
                      )}
                    </form>
                  ) : (
                    <div
                      className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-md flex flex-col gap-4 relative overflow-hidden transition-all duration-300 w-full text-center py-8 space-y-3"
                      style={{
                        margin: (previewState.rootNode && previewState.rootNode.props && mapSpacingStyles(previewState.rootNode.props).margin !== undefined)
                          ? mapSpacingStyles(previewState.rootNode.props).margin
                          : '0 auto',
                        padding: (previewState.rootNode && previewState.rootNode.props && mapSpacingStyles(previewState.rootNode.props).padding !== undefined)
                          ? mapSpacingStyles(previewState.rootNode.props).padding
                          : '24px',
                        maxWidth: (previewState.rootNode && previewState.rootNode.props && mapSpacingStyles(previewState.rootNode.props).maxWidth !== undefined)
                          ? mapSpacingStyles(previewState.rootNode.props).maxWidth
                          : '448px'
                      }}
                    >
                      <div
                        className="absolute top-0 left-0 w-full h-1 transition-all duration-300"
                        style={{
                          backgroundColor: themeColor === 'indigo' ? '#4f46e5' : themeColor === 'emerald' ? '#059669' : themeColor === 'amber' ? '#d97706' : '#dc2626'
                        }}
                      />
                      <Check className="w-12 h-12 text-emerald-600 mx-auto" />
                      <h4 className="font-bold text-sm text-zinc-900 dark:text-zinc-100">Successfully Subscribed!</h4>
                      <button onClick={handleResetSubscribe} className={`text-[10px] font-bold hover:underline transition-colors ${COLOR_TEXT_MAP[themeColor]}`}>Reset Demo</button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="principles" className="space-y-6 scroll-mt-20">
          <div className="space-y-1">
            <h3 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-100">Design principles</h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">Everything in Acme UI is guided by a few key principles.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex items-start gap-4 p-5 border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-xl">
              <div className="p-3 bg-violet-50 dark:bg-violet-950/60 rounded-xl text-violet-600"><Eye className="w-5 h-5" /></div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold">Clarity</h4>
                <p className="text-[10px] text-zinc-400 leading-relaxed">Components are designed to be intuitive and easy to understand and integrate.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-5 border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-xl">
              <div className="p-3 bg-indigo-50 dark:bg-indigo-950/60 rounded-xl text-indigo-600"><Sliders className="w-5 h-5" /></div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold">Flexibility</h4>
                <p className="text-[10px] text-zinc-400 leading-relaxed">Flexible APIs and props to support a wide range of use cases.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-5 border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-xl">
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/60 rounded-xl text-emerald-600"><Grid className="w-5 h-5" /></div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold">Consistency</h4>
                <p className="text-[10px] text-zinc-400 leading-relaxed">A unified design system that keeps your product consistent.</p>
              </div>
            </div>
            <div className="flex items-start gap-4 p-5 border border-zinc-200/80 dark:border-zinc-800 bg-white dark:bg-zinc-900 rounded-xl">
              <div className="p-3 bg-amber-50 dark:bg-amber-950/60 rounded-xl text-amber-600"><Zap className="w-5 h-5" /></div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold">Performance</h4>
                <p className="text-[10px] text-zinc-400 leading-relaxed">Lightweight, optimized components for high performance.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <PageSidebar
        themeColor={themeColor}
        onThemeColorChange={setThemeColor}
        showColorPicker
        toc={[
          { href: '#why-acme', label: 'Why Acme UI?', level: 1 },
          { href: '#included', label: "What's Included?", level: 2 },
          { href: '#stack', label: 'Works with your stack', level: 2 },
          { href: '#playground', label: 'Quick Example', level: 2 },
          { href: '#principles', label: 'Design principles', level: 2 },
        ]}
        cards={[
          {
            title: 'Built for developers',
            description: 'Acme UI is open source and built in TypeScript. Contributions are welcome!',
            action: { label: 'View on GitHub', href: 'https://github.com', icon: <Github className="w-3.5 h-3.5" />, variant: 'outline', external: true },
          },
          {
            title: 'Customizable with tokens',
            description: 'Use our design tokens to easily customize colors, spacing, typography, and more.',
            action: { label: 'Explore Tokens', href: '/acme-ui/introduction#design-tokens', icon: <Sparkles className="w-3.5 h-3.5" />, variant: 'outline' },
          },
          {
            title: 'New to Acme UI?',
            description: 'Start with the Getting Started guide to set up your project.',
            action: { label: 'Get Started', href: '/acme-ui/introduction', variant: 'solid' },
            tinted: true,
          },
        ]}
        linkPair={{
          left: { href: 'https://github.com', label: 'GitHub', icon: <Github className="w-3 h-3" />, external: true },
          right: { href: 'https://discord.com', label: 'Discord', icon: <MessageSquare className="w-3 h-3" />, external: true },
        }}
      />

      {isShareOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-zinc-950/65 backdrop-blur-xs" onClick={() => setIsShareOpen(false)} />
          <div className="relative w-full max-w-sm bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-extrabold text-sm flex items-center gap-1.5"><Send className="w-4 h-4 text-indigo-500" /><span>Share Acme UI Docs</span></h4>
              <button onClick={() => setIsShareOpen(false)} className="p-1 text-zinc-400 hover:text-zinc-800"><X className="w-4 h-4" /></button>
            </div>
            <div className="flex items-center gap-2 border border-zinc-200 dark:border-zinc-800 p-2 rounded-xl bg-zinc-50">
              <input type="text" readOnly value="https://acme-ui.docs/introduction" className="flex-1 bg-transparent text-[10px] font-mono border-none outline-hidden" />
              <button onClick={() => { navigator.clipboard.writeText('https://acme-ui.docs/introduction'); alert('Copied!'); setIsShareOpen(false); }} className={`px-2.5 py-1 text-white rounded-lg text-[10px] font-semibold transition-all ${COLOR_BG_MAP[themeColor]}`}>Copy</button>
            </div>
          </div>
        </div>
      )}

      {isExportOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-zinc-950/65 backdrop-blur-xs" onClick={() => setIsExportOpen(false)} />
          <div className="relative w-full max-w-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 shadow-2xl space-y-4 max-h-[90vh] flex flex-col">
            <div className="flex items-center justify-between">
              <h4 className="font-extrabold text-sm flex items-center gap-1.5"><FileCode className="w-4 h-4 text-indigo-500" /><span>Export Component Implementation</span></h4>
              <button onClick={() => setIsExportOpen(false)} className="p-1 text-zinc-400 hover:text-zinc-800"><X className="w-4 h-4" /></button>
            </div>
            <div className="flex-1 min-h-[160px] overflow-y-auto bg-zinc-950 text-zinc-300 p-4 rounded-xl font-mono text-[10px] relative">
              <button onClick={() => { navigator.clipboard.writeText(sampleCode); alert('Copied!'); setIsExportOpen(false); }} className="absolute top-4 right-4 px-2 py-1 bg-zinc-900 border border-zinc-800 text-zinc-300 rounded-md text-[10px] font-semibold">Copy All</button>
              <pre>{sampleCode}</pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
