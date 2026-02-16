import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { ContentService, AboutContent } from '../../../../core/services/content.service';

@Component({
  selector: 'app-about-content',
  templateUrl: './about-content.component.html',
  styleUrls: ['./about-content.component.css']
})
export class AboutContentComponent implements OnInit {
  aboutForm!: FormGroup;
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
    this.aboutForm = this.fb.group({
      whoWeAreTitle: ['', Validators.required],
      whoWeAreDescription: ['', [Validators.required, Validators.minLength(50)]],
      whoWeAreImage: [''],
      
      ourRoleTitle: ['', Validators.required],
      ourRoleDescription: ['', Validators.required],
      ourRolePoints: this.fb.array([]),
      
      ourValues: this.fb.array([])
    });
  }

  get ourRolePoints(): FormArray {
    return this.aboutForm.get('ourRolePoints') as FormArray;
  }

  get ourValues(): FormArray {
    return this.aboutForm.get('ourValues') as FormArray;
  }

  addRolePoint(): void {
    this.ourRolePoints.push(this.fb.control('', Validators.required));
  }

  removeRolePoint(index: number): void {
    this.ourRolePoints.removeAt(index);
  }

  createValueGroup(value: any = null): FormGroup {
    return this.fb.group({
      id: [value?.id || Date.now().toString()],
      title: [value?.title || '', Validators.required],
      description: [value?.description || '', Validators.required],
      icon: [value?.icon || 'fas fa-star', Validators.required]
    });
  }

  addValue(): void {
    this.ourValues.push(this.createValueGroup());
  }

  removeValue(index: number): void {
    this.ourValues.removeAt(index);
  }

  loadContent(): void {
    this.contentService.getAboutContent().subscribe(content => {
      this.aboutForm.patchValue({
        whoWeAreTitle: content.whoWeAre.title,
        whoWeAreDescription: content.whoWeAre.description,
        whoWeAreImage: content.whoWeAre.image,
        
        ourRoleTitle: content.ourRole.title,
        ourRoleDescription: content.ourRole.description
      });

      // Charger les points du rôle
      this.ourRolePoints.clear();
      content.ourRole.points.forEach(point => {
        this.ourRolePoints.push(this.fb.control(point, Validators.required));
      });

      // Charger les valeurs
      this.ourValues.clear();
      content.ourValues.forEach(value => {
        this.ourValues.push(this.createValueGroup(value));
      });
    });
  }

  async onSubmit(): Promise<void> {
    if (this.aboutForm.invalid) {
      this.aboutForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.successMessage = '';
    this.errorMessage = '';

    const formValue = this.aboutForm.value;
    const content: AboutContent = {
      whoWeAre: {
        title: formValue.whoWeAreTitle,
        description: formValue.whoWeAreDescription,
        image: formValue.whoWeAreImage
      },
      ourRole: {
        title: formValue.ourRoleTitle,
        description: formValue.ourRoleDescription,
        points: formValue.ourRolePoints
      },
      ourValues: formValue.ourValues
    };

    this.contentService.updateAboutContent(content).subscribe({
      next: () => {
        this.successMessage = 'Contenu de la page "À propos" mis à jour avec succès !';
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
    const control = this.aboutForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  getErrorMessage(field: string): string {
    const control = this.aboutForm.get(field);
    
    if (!control || !control.errors) {
      return '';
    }

    if (control.errors['required']) {
      return 'Ce champ est requis';
    }
    
    if (control.errors['minlength']) {
      return `Minimum ${control.errors['minlength'].requiredLength} caractères`;
    }

    return '';
  }
}