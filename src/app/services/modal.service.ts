import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface ModalState {
  isOpen: boolean;
  content?: string;
  title?: string;
  type?: 'diagram' | 'image' | 'content';
}

export interface DiagramModalData {
  svg: string;
  title?: string;
  zoomable?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class ModalService {
  private modalState$ = new BehaviorSubject<ModalState>({ isOpen: false });

  // Expose convenience observables for easier consumption
  isOpen$: Observable<boolean> = this.modalState$.pipe(map(state => state.isOpen));
  content$: Observable<string> = this.modalState$.pipe(map(state => state.content || ''));

  getModalState(): Observable<ModalState> {
    return this.modalState$.asObservable();
  }

  openDiagramModal(data: DiagramModalData): void {
    this.modalState$.next({
      isOpen: true,
      content: data.svg,
      title: data.title || 'Diagram',
      type: 'diagram'
    });
  }

  openContentModal(content: string, title?: string): void {
    this.modalState$.next({
      isOpen: true,
      content,
      title,
      type: 'content'
    });
  }

  closeModal(): void {
    this.modalState$.next({ isOpen: false });
  }

  closeDiagramModal(): void {
    this.closeModal();
  }

  isModalOpen(): boolean {
    return this.modalState$.value.isOpen;
  }
}