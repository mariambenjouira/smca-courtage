import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { ContactService } from 'src/app/core/services/contact.service';
import { AuditForm } from 'src/app/core/models/contact.model';

@Component({
  selector: 'app-audit-form',
  templateUrl: './audit-form.component.html',
  styleUrls: ['./audit-form.component.css']
})
export class AuditFormComponent implements OnInit {
  auditForm!: FormGroup;
  isSubmitting = false;
  submitSuccess = false;
  submitError = false;
  errorMessage = '';

  secteurs = [
    'Agriculture',
    'Agroalimentaire',
    'Commerce',
    'Construction / BTP',
    'Éducation',
    'Énergie',
    'Finance / Banque',
    'Hôtellerie / Restauration',
    'Immobilier',
    'Industrie',
    'Informatique / Technologies',
    'Santé',
    'Services',
    'Textile',
    'Transport / Logistique',
    'Autre'
  ];

  typesAssurance = [
    { value: 'automobile', label: 'Assurance Automobile' },
    { value: 'multirisques', label: 'Multirisques Entreprise' },
    { value: 'transport', label: 'Assurance Transport' },
    { value: 'credit', label: 'Assurance Crédit' },
    { value: 'chantier', label: 'Tous Risques Chantier' },
    { value: 'dim', label: 'Package DIM' },
    { value: 'accidents', label: 'Individuelle Accidents' },
    { value: 'voyage', label: 'Assurance Voyage' },
    { value: 'retraite', label: 'Épargne Retraite' }
  ];

  constructor(
    private fb: FormBuilder,
    private contactService: ContactService
  ) { }

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.auditForm = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(2)]],
      prenom: ['', [Validators.required, Validators.minLength(2)]],
      societe: ['', Validators.required],
      telephone: ['', [Validators.required, Validators.pattern(/^[0-9]{8,}$/)]],
      email: ['', [Validators.required, Validators.email]],
      secteurActivite: ['', Validators.required],
      nombreEmployes: [''],
      typeAssurance: this.fb.array([], Validators.required),
      messageComplementaire: ['']
    });
  }

  get f() {
    return this.auditForm.controls;
  }

  get typeAssuranceArray(): FormArray {
    return this.auditForm.get('typeAssurance') as FormArray;
  }

  onCheckboxChange(event: any): void {
    const checkArray: FormArray = this.typeAssuranceArray;

    if (event.target.checked) {
      checkArray.push(this.fb.control(event.target.value));
    } else {
      let i: number = 0;
      checkArray.controls.forEach((item) => {
        if (item.value == event.target.value) {
          checkArray.removeAt(i);
          return;
        }
        i++;
      });
    }
  }

  async onSubmit(): Promise<void> {
    if (this.auditForm.invalid) {
      this.auditForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.submitSuccess = false;
    this.submitError = false;

    const formData: AuditForm = {
      ...this.auditForm.value,
      typeAssurance: this.typeAssuranceArray.value
    };

    try {
      const result = await this.contactService.simulateAuditSubmit(formData);
      
      if (result.success) {
        this.submitSuccess = true;
        this.auditForm.reset();
        this.typeAssuranceArray.clear();
        
        setTimeout(() => {
          this.submitSuccess = false;
        }, 5000);
      }
    } catch (error) {
      this.submitError = true;
      this.errorMessage = 'Une erreur est survenue. Veuillez réessayer.';
      
      setTimeout(() => {
        this.submitError = false;
      }, 5000);
    } finally {
      this.isSubmitting = false;
    }
  }

  hasError(field: string): boolean {
    const control = this.auditForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  getErrorMessage(field: string): string {
    const control = this.auditForm.get(field);
    
    if (!control || !control.errors) {
      return '';
    }

    if (control.errors['required']) {
      return 'Ce champ est requis';
    }
    
    if (control.errors['email']) {
      return 'Email invalide';
    }
    
    if (control.errors['minlength']) {
      return `Minimum ${control.errors['minlength'].requiredLength} caractères`;
    }
    
    if (control.errors['pattern']) {
      return 'Format invalide';
    }

    return '';
  }
}
