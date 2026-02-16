import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PartnersService } from '../../../../core/services/partners.service';
import { Partner } from '../../../../core/models/partner.model';

@Component({
  selector: 'app-partner-form-modal',
  templateUrl: './partner-form-modal.component.html',
  styleUrls: ['./partner-form-modal.component.css']
})
export class PartnerFormModalComponent implements OnInit {
  @Input() partner: Partner | null = null;
  @Input() isEditMode = false;
  @Output() close = new EventEmitter<void>();
  @Output() saved = new EventEmitter<void>();

  partnerForm!: FormGroup;
  isSubmitting = false;
  errorMessage = '';
  logoPreview: string | null = null;
  selectedFile: File | null = null;

  partnerTypes = [
    'Assurances Dommages',
    'Assurances Vie',
    'Assurances Personnes',
    'Assurances Takaful',
    'Assurances Mixtes',
    'Assurances Dommages & Personnes'
  ];

  constructor(
    private fb: FormBuilder,
    private partnersService: PartnersService
  ) { }

  ngOnInit(): void {
    this.initForm();
    if (this.partner) {
      this.populateForm();
    }
  }

  initForm(): void {
    this.partnerForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      type: ['', Validators.required],
      description: ['', [Validators.required, Validators.minLength(10)]],
      website: ['', Validators.pattern(/^https?:\/\/.+/)],
      active: [true],
      displayOrder: [1, [Validators.required, Validators.min(1)]]
    });
  }

  populateForm(): void {
    if (this.partner) {
      this.partnerForm.patchValue({
        name: this.partner.name,
        type: this.partner.type,
        description: this.partner.description,
        website: this.partner.website,
        active: this.partner.active,
        displayOrder: this.partner.displayOrder
      });
      this.logoPreview = this.partner.logo;
    }
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      // Vérifier le type de fichier
      if (!file.type.startsWith('image/')) {
        this.errorMessage = 'Veuillez sélectionner une image valide';
        return;
      }

      // Vérifier la taille (max 2MB)
      if (file.size > 2 * 1024 * 1024) {
        this.errorMessage = 'L\'image ne doit pas dépasser 2MB';
        return;
      }

      this.selectedFile = file;
      this.errorMessage = '';

      // Prévisualisation
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.logoPreview = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  }

  removeLogo(): void {
    this.selectedFile = null;
    this.logoPreview = null;
  }

  onClose(): void {
    this.close.emit();
  }

  async onSubmit(): Promise<void> {
    if (this.partnerForm.invalid) {
      this.partnerForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';

    try {
      const formData = this.partnerForm.value;

      // Simuler l'upload de fichier
      let logoUrl = this.logoPreview || 'assets/images/partners/placeholder.png';
      
      if (this.selectedFile) {
        // En production, uploader l'image vers un serveur
        // logoUrl = await this.uploadImage(this.selectedFile);
        logoUrl = await this.simulateImageUpload(this.selectedFile);
      }

      const partnerData = {
        ...formData,
        logo: logoUrl
      };

      if (this.isEditMode && this.partner) {
        // Mode édition
        this.partnersService.updatePartner(this.partner.id, partnerData).subscribe({
          next: () => {
            this.saved.emit();
          },
          error: (error) => {
            this.errorMessage = 'Erreur lors de la mise à jour du partenaire';
            this.isSubmitting = false;
          }
        });
      } else {
        // Mode création
        this.partnersService.addPartner(partnerData).subscribe({
          next: () => {
            this.saved.emit();
          },
          error: (error) => {
            this.errorMessage = 'Erreur lors de la création du partenaire';
            this.isSubmitting = false;
          }
        });
      }
    } catch (error) {
      this.errorMessage = 'Une erreur est survenue';
      this.isSubmitting = false;
    }
  }

  private simulateImageUpload(file: File): Promise<string> {
    // Simulation de l'upload - En production, utiliser un vrai service d'upload
    return new Promise((resolve) => {
      setTimeout(() => {
        const reader = new FileReader();
        reader.onload = (e: any) => {
          resolve(e.target.result);
        };
        reader.readAsDataURL(file);
      }, 1000);
    });
  }

  hasError(field: string): boolean {
    const control = this.partnerForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  getErrorMessage(field: string): string {
    const control = this.partnerForm.get(field);
    
    if (!control || !control.errors) {
      return '';
    }

    if (control.errors['required']) {
      return 'Ce champ est requis';
    }
    
    if (control.errors['minlength']) {
      return `Minimum ${control.errors['minlength'].requiredLength} caractères`;
    }

    if (control.errors['pattern']) {
      return 'Format invalide (doit commencer par http:// ou https://)';
    }

    if (control.errors['min']) {
      return `La valeur minimum est ${control.errors['min'].min}`;
    }

    return '';
  }
}