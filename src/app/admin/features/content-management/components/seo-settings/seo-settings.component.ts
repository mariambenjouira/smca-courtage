import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ContentService, SEOSettings } from '../../../../core/services/content.service';

@Component({
  selector: 'app-seo-settings',
  templateUrl: './seo-settings.component.html',
  styleUrls: ['./seo-settings.component.css']
})
export class SeoSettingsComponent implements OnInit {
  seoForm!: FormGroup;
  isSubmitting = false;
  successMessage = '';
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private contentService: ContentService
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.loadSettings();
  }

  initForm(): void {
    this.seoForm = this.fb.group({
      homeTitle: ['', [Validators.required, Validators.maxLength(60)]],
      homeDescription: ['', [Validators.required, Validators.maxLength(160)]],
      homeKeywords: [''],
      
      aboutTitle: ['', [Validators.required, Validators.maxLength(60)]],
      aboutDescription: ['', [Validators.required, Validators.maxLength(160)]],
      aboutKeywords: [''],
      
      contactTitle: ['', [Validators.required, Validators.maxLength(60)]],
      contactDescription: ['', [Validators.required, Validators.maxLength(160)]],
      contactKeywords: [''],
      
      siteName: ['', Validators.required],
      siteUrl: ['', [Validators.required, Validators.pattern(/^https?:\/\/.+/)]],
      robotsTxt: [''],
      googleAnalyticsId: [''],
      facebookPixelId: ['']
    });
  }

  loadSettings(): void {
    this.contentService.getSEOSettings().subscribe(settings => {
      this.seoForm.patchValue({
        homeTitle: settings.homePage.title,
        homeDescription: settings.homePage.description,
        homeKeywords: settings.homePage.keywords,
        
        aboutTitle: settings.aboutPage.title,
        aboutDescription: settings.aboutPage.description,
        aboutKeywords: settings.aboutPage.keywords,
        
        contactTitle: settings.contactPage.title,
        contactDescription: settings.contactPage.description,
        contactKeywords: settings.contactPage.keywords,
        
        siteName: settings.globalSettings.siteName,
        siteUrl: settings.globalSettings.siteUrl,
        robotsTxt: settings.globalSettings.robotsTxt,
        googleAnalyticsId: settings.globalSettings.googleAnalyticsId,
        facebookPixelId: settings.globalSettings.facebookPixelId
      });
    });
  }

  async onSubmit(): Promise<void> {
    if (this.seoForm.invalid) {
      this.seoForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.successMessage = '';
    this.errorMessage = '';

    const formValue = this.seoForm.value;
    const settings: SEOSettings = {
      homePage: {
        title: formValue.homeTitle,
        description: formValue.homeDescription,
        keywords: formValue.homeKeywords
      },
      aboutPage: {
        title: formValue.aboutTitle,
        description: formValue.aboutDescription,
        keywords: formValue.aboutKeywords
      },
      contactPage: {
        title: formValue.contactTitle,
        description: formValue.contactDescription,
        keywords: formValue.contactKeywords
      },
      globalSettings: {
        siteName: formValue.siteName,
        siteUrl: formValue.siteUrl,
        robotsTxt: formValue.robotsTxt,
        googleAnalyticsId: formValue.googleAnalyticsId,
        facebookPixelId: formValue.facebookPixelId
      }
    };

    this.contentService.updateSEOSettings(settings).subscribe({
      next: () => {
        this.successMessage = 'Paramètres SEO mis à jour avec succès !';
        this.isSubmitting = false;
        
        setTimeout(() => {
          this.successMessage = '';
        }, 3000);
      },
      error: (error) => {
        this.errorMessage = 'Erreur lors de la mise à jour des paramètres SEO';
        this.isSubmitting = false;
      }
    });
  }

  getCharacterCount(field: string): number {
    return this.seoForm.get(field)?.value?.length || 0;
  }

  hasError(field: string): boolean {
    const control = this.seoForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  getErrorMessage(field: string): string {
    const control = this.seoForm.get(field);
    
    if (!control || !control.errors) {
      return '';
    }

    if (control.errors['required']) {
      return 'Ce champ est requis';
    }
    
    if (control.errors['maxlength']) {
      return `Maximum ${control.errors['maxlength'].requiredLength} caractères`;
    }

    if (control.errors['pattern']) {
      return 'Format invalide (doit commencer par http:// ou https://)';
    }

    return '';
  }
}