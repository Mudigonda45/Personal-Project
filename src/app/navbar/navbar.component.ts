import { AfterViewInit, Component, HostListener, OnDestroy, signal } from '@angular/core';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements AfterViewInit, OnDestroy {
  readonly menuOpen = signal(false);
  readonly activeSection = signal('');
  readonly navLinks = [
    { label: 'About', href: '#about', section: 'about' },
    { label: 'Experience', href: '#experience', section: 'experience' },
    { label: 'Skills', href: '#skills', section: 'skills' },
    { label: 'Projects', href: '#projects', section: 'projects' },
    { label: 'Education', href: '#education', section: 'education' }
  ];

  private sectionObserver?: IntersectionObserver;

  ngAfterViewInit(): void {
    if (typeof IntersectionObserver === 'undefined') return;

    const visibleSections = new Map<string, IntersectionObserverEntry>();
    this.sectionObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visibleSections.set(entry.target.id, entry);
        else visibleSections.delete(entry.target.id);
      }

      const current = [...visibleSections.values()]
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      this.activeSection.set(current?.target.id ?? '');
    }, {
      rootMargin: `-${Math.round(window.innerHeight * 0.2)}px 0px -${Math.round(window.innerHeight * 0.6)}px 0px`,
      threshold: 0
    });

    for (const link of this.navLinks) {
      const section = document.getElementById(link.section);
      if (section) this.sectionObserver.observe(section);
    }
  }

  ngOnDestroy(): void {
    this.sectionObserver?.disconnect();
  }

  toggleMenu(): void {
    this.menuOpen.update(isOpen => !isOpen);
  }

  @HostListener('document:keydown.escape')
  closeMenuOnEscape(): void {
    this.closeMenu();
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }
}
