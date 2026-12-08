import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';

declare global {
  interface Window {
    initPortfolioParticles?: (canvas: HTMLCanvasElement) => () => void;
  }
}

@Component({
  selector: 'app-home',

  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements AfterViewInit, OnDestroy {
  @ViewChild('particlesCanvas', { static: true })
  private particlesCanvas!: ElementRef<HTMLCanvasElement>;

  private stopParticles?: () => void;

  ngAfterViewInit(): void {
    this.stopParticles = window.initPortfolioParticles?.(this.particlesCanvas.nativeElement);
  }

  ngOnDestroy(): void {
    this.stopParticles?.();
  }
}
