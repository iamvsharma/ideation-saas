import React from 'react';

export interface SubSection {
  text: string;
  level: number;
  pos: number;
  nodeSize: number;
  wordCount: number;
}

export interface SectionItem {
  text: string;
  level: number;
  pos: number;
  nodeSize: number;
  wordCount: number;
  subSections: SubSection[];
}

export interface OutlineH2ItemProps {
  section: SectionItem;
  sIndex: number;
  isSectionActive: boolean;
  isCollapsed: boolean;
  sectionTotalWords: number;
  isFirst: boolean;
  isLast: boolean;
  onHeadingClick: (pos: number) => void;
  onToggleCollapse: (text: string, e: React.MouseEvent) => void;
  onMoveSection: (sIndex: number, direction: 'up' | 'down') => void;
  onAddSubSection: (parentPos: number, parentSize: number) => void;
  onDeleteHeading: (pos: number, nodeSize: number) => void;
}
