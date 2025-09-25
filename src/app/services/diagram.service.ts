import { Injectable, inject } from '@angular/core';
import { ModalService, DiagramModalData } from './modal.service';

@Injectable({
  providedIn: 'root'
})
export class DiagramService {
  private modalService = inject(ModalService);
  private mermaidPromise: Promise<typeof import('mermaid')> | null = null;
  private isInitialized = false;

  async renderMermaidDiagrams(container: HTMLElement): Promise<void> {
    // Wait for DOM to be fully ready
    await new Promise(resolve => setTimeout(resolve, 100));
    
    // Look for both pre-rendered diagrams and raw mermaid code
    const mermaidElements = container.querySelectorAll('.language-mermaid');
    const existingSvgs = container.querySelectorAll('.language-mermaid svg');
    
    // If we already have SVGs, just add click handlers
    if (existingSvgs.length > 0) {
      existingSvgs.forEach((svgElement) => {
        const svg = svgElement as SVGElement;
        svg.style.cursor = 'pointer';
        svg.addEventListener('click', () => {
          const modalData: DiagramModalData = {
            svg: svg.outerHTML,
            title: 'Diagram',
            zoomable: true
          };
          this.modalService.openDiagramModal(modalData);
        });
      });
      return;
    }
    
    if (mermaidElements.length === 0) {
      // No mermaid elements found, maybe DOM isn't ready yet
      return;
    }
    
    try {
      // Ensure mermaid is loaded and initialized properly
      const mermaid = await this.ensureMermaidLoaded();
      
      for (let index = 0; index < mermaidElements.length; index++) {
        const element = mermaidElements[index];
        const graphDefinition = element.textContent?.trim();
        
        if (!graphDefinition) continue;
        
        // Skip if this looks like CSS or already rendered content
        if (graphDefinition.includes('#mermaid-') || graphDefinition.includes('font-family')) {
          continue;
        }
        
        // Skip if it doesn't look like mermaid syntax
        if (!this.isValidMermaidSyntax(graphDefinition)) {
          console.warn('Skipping invalid mermaid syntax:', graphDefinition.substring(0, 100));
          continue;
        }

        try {
          // Add retry logic for production reliability
          let attempts = 0;
          let svg = '';
          while (attempts < 3) {
            try {
              const result = await mermaid.default.render(`mermaid-${index}-${Date.now()}`, graphDefinition);
              svg = result.svg;
              break;
            } catch (renderError) {
              attempts++;
              if (attempts >= 3) {
                throw renderError;
              }
              // Wait before retry
              await new Promise(resolve => setTimeout(resolve, 100));
            }
          }
          
          element.innerHTML = svg;
          
          // Add click handler for modal zoom
          const svgElement = element.querySelector('svg');
          if (svgElement) {
            svgElement.style.cursor = 'pointer';
            svgElement.addEventListener('click', () => {
              const modalData: DiagramModalData = {
                svg,
                title: 'Diagram',
                zoomable: true
              };
              this.modalService.openDiagramModal(modalData);
            });
          }
        } catch (error) {
          console.error('Error rendering mermaid diagram:', error);
          element.innerHTML = '<p class="diagram-error">Error rendering diagram</p>';
        }
      }
    } catch (error) {
      console.error('Error loading mermaid:', error);
    }
  }

  private async ensureMermaidLoaded(): Promise<typeof import('mermaid')> {
    if (this.mermaidPromise) {
      return this.mermaidPromise;
    }

    this.mermaidPromise = this.loadMermaid();
    return this.mermaidPromise;
  }

  private async loadMermaid(): Promise<typeof import('mermaid')> {
    try {
      const mermaid = await import('mermaid');
      
      if (!this.isInitialized) {
        mermaid.default.initialize({
          startOnLoad: false,
          theme: 'default',
          securityLevel: 'loose',
          fontFamily: 'Metropolis, Avenir Next, Helvetica Neue, Arial, sans-serif'
        });
        this.isInitialized = true;
      }
      
      return mermaid;
    } catch (error) {
      console.error('Failed to load mermaid:', error);
      throw error;
    }
  }

  private isValidMermaidSyntax(text: string): boolean {
    const mermaidKeywords = [
      'graph', 'flowchart', 'sequenceDiagram', 'classDiagram', 'stateDiagram',
      'erDiagram', 'journey', 'gantt', 'pie', 'gitgraph', 'mindmap',
      'timeline', 'quadrantChart', 'requirementDiagram', 'c4Context'
    ];
    
    const firstLine = text.split('\n')[0].trim().toLowerCase();
    return mermaidKeywords.some(keyword => firstLine.includes(keyword));
  }
}