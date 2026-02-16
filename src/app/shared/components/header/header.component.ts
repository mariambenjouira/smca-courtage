import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  isScrolled = false;
  isMobileMenuOpen = false;

  menuItems = [
    { label: 'Accueil', route: '/' },
    { label: 'À Propos', route: '/a-propos' },
    { label: 'Assurances Dommages', route: '/assurances-dommages' },
    { label: 'Assurances de Personnes', route: '/assurances-personnes' },
    { label: 'Audit & Conseil', route: '/audit-conseil' },
    { label: 'Partenaires', route: '/partenaires' },
    { label: 'Contact', route: '/contact' }
  ];

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 50;
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  closeMobileMenu() {
    this.isMobileMenuOpen = false;
  }
}
