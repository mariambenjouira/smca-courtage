import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ContentService, HomeContent } from '../../../../core/services/content.service';

@Component({
  selector: 'app-home-content',
  templateUrl: './home-content.component.html',
  styleUrls: ['./home-content.component.css']
})
export class HomeContentComponent implements OnInit {
  homeForm!: FormGroup;
  isSubmitting = false;
  successMessage = '';
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private contentService: ContentService
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.loadContent();
  }

  initForm(): void {
    this.homeForm = this.fb.group({
      heroTitle: ['', [Validators.required, Validators.minLength(3)]],
      heroSubtitle: ['', [Validators.required, Validators.minLength(5)]],
      heroDescription: ['', [Validators.required, Validators.minLength(10)]],
      heroCtaPrimary: ['', Validators.required],
      heroCtaSecondary: ['', Validators.required],
      heroBackgroundImage: [''],
      
      missionTitle: ['', Validators.required],
      missionDescription: ['', [Validators.required, Validators.minLength(20)]],
      
      statsClients: [0, [Validators.required, Validators.min(0)]],
      statsExperience: [0, [Validators.required, Validators.min(0)]],
      statsPartners: [0, [Validators.required, Validators.min(0)]],
      statsSatisfaction: [0, [Validators.required, Validators.min(0), Validators.max(100)]]
    });
  }

  loadContent(): void {
    this.contentService.getHomeContent().subscribe(content => {
      this.homeForm.patchValue({
        heroTitle: content.hero.title,
        heroSubtitle: content.hero.subtitle,
        heroDescription: content.hero.description,
        heroCtaPrimary: content.hero.ctaPrimary,
        heroCtaSecondary: content.hero.ctaSecondary,
        heroBackgroundImage: content.hero.backgroundImage,
        
        missionTitle: content.mission.title,
        missionDescription: content.mission.description,
        
        statsClients: content.stats.clients,
        statsExperience: content.stats.experience,
        statsPartners: content.stats.partners,
        statsSatisfaction: content.stats.satisfaction
      });
    });
  }

  async onSubmit(): Promise<void> {
    if (this.homeForm.invalid) {
      this.homeForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.successMessage = '';
    this.errorMessage = '';

    const formValue = this.homeForm.value;
    const content: HomeContent = {
      hero: {
        title: formValue.heroTitle,
        subtitle: formValue.heroSubtitle,
        description: formValue.heroDescription,
        ctaPrimary: formValue.heroCtaPrimary,
        ctaSecondary: formValue.heroCtaSecondary,
        backgroundImage: formValue.heroBackgroundImage
      },
      mission: {
        title: formValue.missionTitle,
        description: formValue.missionDescription
      },
      stats: {
        clients: formValue.statsClients,
        experience: formValue.statsExperience,
        partners: formValue.statsPartners,
        satisfaction: formValue.statsSatisfaction
      }
    };

    this.contentService.updateHomeContent(content).subscribe({
      next: () => {
        this.successMessage = 'Contenu de la page d\'accueil mis à jour avec succès !';
        this.isSubmitting = false;
        
        setTimeout(() => {
          this.successMessage = '';
        }, 3000);
      },
      error: (error) => {
        this.errorMessage = 'Erreur lors de la mise à jour du contenu';
        this.isSubmitting = false;
      }
    });
  }

  hasError(field: string): boolean {
    const control = this.homeForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  getErrorMessage(field: string): string {
    const control = this.homeForm.get(field);
    
    if (!control || !control.errors) {
      return '';
    }

    if (control.errors['required']) {
      return 'Ce champ est requis';
    }
    
    if (control.errors['minlength']) {
      return `Minimum ${control.errors['minlength'].requiredLength} caractères`;
    }

    if (control.errors['min']) {
      return `La valeur minimum est ${control.errors['min'].min}`;
    }

    if (control.errors['max']) {
      return `La valeur maximum est ${control.errors['max'].max}`;
    }

    return '';
  }
}