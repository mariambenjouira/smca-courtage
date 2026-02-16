import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';

export interface HomeContent {
  hero: {
    title: string;
    subtitle: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
    backgroundImage: string;
  };
  mission: {
    title: string;
    description: string;
  };
  stats: {
    clients: number;
    experience: number;
    partners: number;
    satisfaction: number;
  };
}

export interface AboutContent {
  whoWeAre: {
    title: string;
    description: string;
    image: string;
  };
  ourRole: {
    title: string;
    description: string;
    points: string[];
  };
  ourValues: Array<{
    id: string;
    title: string;
    description: string;
    icon: string;
  }>;
}

export interface ServiceContent {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
  active: boolean;
}

export interface SEOSettings {
  homePage: {
    title: string;
    description: string;
    keywords: string;
  };
  aboutPage: {
    title: string;
    description: string;
    keywords: string;
  };
  contactPage: {
    title: string;
    description: string;
    keywords: string;
  };
  globalSettings: {
    siteName: string;
    siteUrl: string;
    robotsTxt: string;
    googleAnalyticsId: string;
    facebookPixelId: string;
  };
}

@Injectable({
  providedIn: 'root'
})
export class ContentService {
  private readonly HOME_CONTENT_KEY = 'home_content';
  private readonly ABOUT_CONTENT_KEY = 'about_content';
  private readonly SERVICES_CONTENT_KEY = 'services_content';
  private readonly SEO_SETTINGS_KEY = 'seo_settings';

  private defaultHomeContent: HomeContent = {
    hero: {
      title: 'SMCA Courtage',
      subtitle: 'Votre Partenaire de Confiance en Assurance',
      description: 'Expert en courtage d\'assurance en Tunisie depuis plus de 20 ans',
      ctaPrimary: 'Demander un devis',
      ctaSecondary: 'Nos services',
      backgroundImage: 'assets/images/hero-bg.jpg'
    },
    mission: {
      title: 'Notre Mission',
      description: 'Accompagner nos clients dans la protection de leurs biens et de leurs proches en proposant des solutions d\'assurance sur mesure adaptées à leurs besoins spécifiques.'
    },
    stats: {
      clients: 500,
      experience: 20,
      partners: 8,
      satisfaction: 98
    }
  };

  private defaultAboutContent: AboutContent = {
    whoWeAre: {
      title: 'Qui sommes-nous ?',
      description: 'SMCA Courtage est un courtier d\'assurance tunisien indépendant, spécialisé dans le conseil et l\'accompagnement des entreprises et des particuliers. Avec plus de 20 ans d\'expérience, nous mettons notre expertise au service de vos projets.',
      image: 'assets/images/about/team.jpg'
    },
    ourRole: {
      title: 'Notre Rôle',
      description: 'En tant que courtier indépendant, nous agissons comme votre représentant auprès des compagnies d\'assurance.',
      points: [
        'Analyse de vos besoins',
        'Recherche des meilleures offres',
        'Négociation des tarifs',
        'Gestion des sinistres',
        'Suivi personnalisé',
        'Conseil expert'
      ]
    },
    ourValues: [
      {
        id: '1',
        title: 'Indépendance',
        description: 'Nous travaillons avec plusieurs compagnies pour vous offrir les meilleures solutions',
        icon: 'fas fa-handshake'
      },
      {
        id: '2',
        title: 'Transparence',
        description: 'Des informations claires et un accompagnement honnête',
        icon: 'fas fa-eye'
      },
      {
        id: '3',
        title: 'Expertise',
        description: 'Plus de 20 ans d\'expérience dans le courtage d\'assurance',
        icon: 'fas fa-graduation-cap'
      },
      {
        id: '4',
        title: 'Proximité',
        description: 'Un interlocuteur unique et disponible pour vous accompagner',
        icon: 'fas fa-users'
      },
      {
        id: '5',
        title: 'Réactivité',
        description: 'Une réponse rapide à vos demandes et en cas de sinistre',
        icon: 'fas fa-bolt'
      }
    ]
  };

  private defaultServices: ServiceContent[] = [
    {
      id: '1',
      title: 'Assurance Automobile',
      description: 'Protection complète pour votre véhicule',
      icon: 'fas fa-car',
      features: ['Responsabilité civile', 'Tous risques', 'Vol et incendie', 'Bris de glace'],
      active: true
    },
    {
      id: '2',
      title: 'Assurance Multirisques',
      description: 'Couvrez tous vos biens professionnels',
      icon: 'fas fa-building',
      features: ['Incendie', 'Dégâts des eaux', 'Vol', 'RC exploitation'],
      active: true
    },
    {
      id: '3',
      title: 'Assurance Transport',
      description: 'Sécurisez vos marchandises',
      icon: 'fas fa-truck',
      features: ['Transport routier', 'Transport maritime', 'Transport aérien', 'Multimodal'],
      active: true
    },
    {
      id: '4',
      title: 'Package DIM',
      description: 'Couverture santé pour vos employés',
      icon: 'fas fa-user-md',
      features: ['Soins médicaux', 'Hospitalisation', 'Maternité', 'Optique et dentaire'],
      active: true
    }
  ];

  private defaultSEO: SEOSettings = {
    homePage: {
      title: 'SMCA Courtage - Courtier en Assurance Tunisie',
      description: 'Expert en courtage d\'assurance en Tunisie. Solutions d\'assurance automobile, multirisques, transport et santé. Devis gratuit en 24h.',
      keywords: 'courtier assurance tunisie, assurance auto tunisie, assurance entreprise, smca courtage'
    },
    aboutPage: {
      title: 'À Propos - SMCA Courtage',
      description: 'Découvrez SMCA Courtage, votre courtier d\'assurance indépendant en Tunisie. Plus de 20 ans d\'expérience et 500+ clients satisfaits.',
      keywords: 'courtier indépendant tunisie, qui sommes nous smca, expérience assurance'
    },
    contactPage: {
      title: 'Contact - SMCA Courtage',
      description: 'Contactez SMCA Courtage pour un devis gratuit. Réponse en 24h. Téléphone, email ou formulaire de contact.',
      keywords: 'contact smca, devis assurance tunisie, demande assurance'
    },
    globalSettings: {
      siteName: 'SMCA Courtage',
      siteUrl: 'https://www.smca-courtage.tn',
      robotsTxt: 'User-agent: *\nDisallow: /admin/\nAllow: /',
      googleAnalyticsId: '',
      facebookPixelId: ''
    }
  };

  private homeContentSubject = new BehaviorSubject<HomeContent>(this.defaultHomeContent);
  private aboutContentSubject = new BehaviorSubject<AboutContent>(this.defaultAboutContent);
  private servicesSubject = new BehaviorSubject<ServiceContent[]>(this.defaultServices);
  private seoSettingsSubject = new BehaviorSubject<SEOSettings>(this.defaultSEO);

  constructor() {
    this.loadAllContent();
  }

  private loadAllContent(): void {
    this.loadHomeContent();
    this.loadAboutContent();
    this.loadServices();
    this.loadSEOSettings();
  }

  private loadHomeContent(): void {
    const stored = localStorage.getItem(this.HOME_CONTENT_KEY);
    if (stored) {
      try {
        this.homeContentSubject.next(JSON.parse(stored));
      } catch (error) {
        console.error('Error loading home content:', error);
      }
    }
  }

  private loadAboutContent(): void {
    const stored = localStorage.getItem(this.ABOUT_CONTENT_KEY);
    if (stored) {
      try {
        this.aboutContentSubject.next(JSON.parse(stored));
      } catch (error) {
        console.error('Error loading about content:', error);
      }
    }
  }

  private loadServices(): void {
    const stored = localStorage.getItem(this.SERVICES_CONTENT_KEY);
    if (stored) {
      try {
        this.servicesSubject.next(JSON.parse(stored));
      } catch (error) {
        console.error('Error loading services:', error);
      }
    }
  }

  private loadSEOSettings(): void {
    const stored = localStorage.getItem(this.SEO_SETTINGS_KEY);
    if (stored) {
      try {
        this.seoSettingsSubject.next(JSON.parse(stored));
      } catch (error) {
        console.error('Error loading SEO settings:', error);
      }
    }
  }

  // Home Content
  getHomeContent(): Observable<HomeContent> {
    return this.homeContentSubject.asObservable();
  }

  updateHomeContent(content: HomeContent): Observable<boolean> {
    return of(true).pipe(
      delay(500),
      map(() => {
        localStorage.setItem(this.HOME_CONTENT_KEY, JSON.stringify(content));
        this.homeContentSubject.next(content);
        return true;
      })
    );
  }

  // About Content
  getAboutContent(): Observable<AboutContent> {
    return this.aboutContentSubject.asObservable();
  }

  updateAboutContent(content: AboutContent): Observable<boolean> {
    return of(true).pipe(
      delay(500),
      map(() => {
        localStorage.setItem(this.ABOUT_CONTENT_KEY, JSON.stringify(content));
        this.aboutContentSubject.next(content);
        return true;
      })
    );
  }

  // Services
  getServices(): Observable<ServiceContent[]> {
    return this.servicesSubject.asObservable();
  }

  updateService(service: ServiceContent): Observable<boolean> {
    const services = this.servicesSubject.value;
    const index = services.findIndex(s => s.id === service.id);
    
    if (index !== -1) {
      services[index] = service;
      return of(true).pipe(
        delay(500),
        map(() => {
          localStorage.setItem(this.SERVICES_CONTENT_KEY, JSON.stringify(services));
          this.servicesSubject.next([...services]);
          return true;
        })
      );
    }
    
    return of(false);
  }

  // SEO Settings
  getSEOSettings(): Observable<SEOSettings> {
    return this.seoSettingsSubject.asObservable();
  }

  updateSEOSettings(settings: SEOSettings): Observable<boolean> {
    return of(true).pipe(
      delay(500),
      map(() => {
        localStorage.setItem(this.SEO_SETTINGS_KEY, JSON.stringify(settings));
        this.seoSettingsSubject.next(settings);
        return true;
      })
    );
  }

  // Reset
  resetAllContent(): Observable<boolean> {
    return of(true).pipe(
      delay(500),
      map(() => {
        localStorage.removeItem(this.HOME_CONTENT_KEY);
        localStorage.removeItem(this.ABOUT_CONTENT_KEY);
        localStorage.removeItem(this.SERVICES_CONTENT_KEY);
        localStorage.removeItem(this.SEO_SETTINGS_KEY);
        
        this.homeContentSubject.next(this.defaultHomeContent);
        this.aboutContentSubject.next(this.defaultAboutContent);
        this.servicesSubject.next(this.defaultServices);
        this.seoSettingsSubject.next(this.defaultSEO);
        
        return true;
      })
    );
  }
}