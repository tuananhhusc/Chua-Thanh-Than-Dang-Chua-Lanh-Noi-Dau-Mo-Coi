"use client";

import ScrollProgressBar from "./ScrollProgressBar";
import TableOfContents from "./TableOfContents";
import BackToTop from "./BackToTop";
import ReadingControls from "./ReadingControls";
import FootnoteSystem from "./FootnoteSystem";
import EnhancedReadingTools from "./EnhancedReadingTools";
import SearchSystem from "./SearchSystem";
import MobileToc from "./MobileToc";
import ScholarlyDock from "./ScholarlyDock";
import { useState } from "react";

interface ClientWrapperProps {
  tocItems: any[];
}

export default function ClientWrapper({ tocItems }: ClientWrapperProps) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isReadingToolsOpen, setIsReadingToolsOpen] = useState(false);
  const [isTocOpen, setIsTocOpen] = useState(false);
  const [citationTrigger, setCitationTrigger] = useState(0);

  return (
    <>
      <ScrollProgressBar />
      <BackToTop />
      
      <ReadingControls 
        isOpen={isReadingToolsOpen} 
        onOpenChange={setIsReadingToolsOpen} 
      />
      
      <FootnoteSystem />
      
      <SearchSystem 
        items={tocItems} 
        isOpen={isSearchOpen} 
        onOpenChange={setIsSearchOpen} 
      />
      
      <EnhancedReadingTools trigger={citationTrigger} />

      <MobileToc 
        items={tocItems} 
        isOpen={isTocOpen} 
        onOpenChange={setIsTocOpen} 
      />

      <ScholarlyDock 
        onSearch={() => setIsSearchOpen(true)}
        onReadingTools={() => setIsReadingToolsOpen(!isReadingToolsOpen)}
        onToc={() => setIsTocOpen(true)}
        onCitation={() => setCitationTrigger(prev => prev + 1)}
        isReadingToolsOpen={isReadingToolsOpen}
      />
    </>
  );
}
