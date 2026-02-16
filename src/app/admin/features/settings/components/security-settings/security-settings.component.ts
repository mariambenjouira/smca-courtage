import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';

@Component({
  selector: 'app-security-settings',
  templateUrl: './security-settings.component.html',
  styleUrls: ['./security-settings.component.css']
})
export class SecuritySettingsComponent implements OnInit {
  passwordForm!: FormGroup;
  twoFactorEnabled = false;
  sessionsActive = 3;
  isSubmitting = false;
  successMessage = '';
  errorMessage = '';

  showCurrentPassword = false;
  showNewPassword = false;
  showConfirmPassword = false;

  activeSessions = [
    {
      device: 'Chrome sur Windows',
      location: 'Tunis, Tunisie',
      ip: '197.15.XXX.XXX',
      lastActive: new Date(Date.now() - 1000 * 60 * 5),
      current: true
    },
    {
      device: 'Firefox sur Android',
      location: 'Tunis, Tunisie',
      ip: '197.15.XXX.XXX',
      lastActive: new Date(Date.now() - 1000 * 60 * 60 * 2),
      current: false
    },
    {
      device: 'Safari sur iPhone',
      location: 'Sousse, Tunisie',
      ip: '197.16.XXX.XXX',
      lastActive: new Date(Date.now() - 1000 * 60 * 60 * 24),
      current: false
    }
  ];

  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.passwordForm = this.fb.group({
      currentPassword: ['', Validators.required],
      newPassword: ['', [Validators.required, Validators.minLength(8), this.passwordStrengthValidator]],
      confirmPassword: ['', Validators.required]
    }, {
      validators: this.passwordMatchValidator
    });
  }

  passwordStrengthValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value;
    if (!value) return null;

    const hasUpperCase = /[A-Z]/.test(value);
    const hasLowerCase = /[a-z]/.test(value);
    const hasNumeric = /[0-9]/.test(value);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(value);

    const isValid = hasUpperCase && hasLowerCase && hasNumeric && hasSpecialChar;

    return isValid ? null : { passwordStrength: true };
  }

  passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    const newPassword = control.get('newPassword')?.value;
    const confirmPassword = control.get('confirmPassword')?.value;

    if (newPassword && confirmPassword && newPassword !== confirmPassword) {
      return { passwordMismatch: true };
    }

    return null;
  }

  togglePasswordVisibility(field: 'current' | 'new' | 'confirm'): void {
    switch (field) {
      case 'current':
        this.showCurrentPassword = !this.showCurrentPassword;
        break;
      case 'new':
        this.showNewPassword = !this.showNewPassword;
        break;
      case 'confirm':
        this.showConfirmPassword = !this.showConfirmPassword;
        break;
    }
  }

  getPasswordStrength(): { level: string, color: string, width: string } {
    const password = this.passwordForm.get('newPassword')?.value;
    if (!password) return { level: '', color: '', width: '0%' };

    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength++;

    if (strength <= 1) return { level: 'Faible', color: '#dc3545', width: '25%' };
    if (strength === 2) return { level: 'Moyen', color: '#ffc107', width: '50%' };
    if (strength === 3) return { level: 'Bon', color: '#17a2b8', width: '75%' };
    return { level: 'Fort', color: '#28a745', width: '100%' };
  }

  async onSubmitPassword(): Promise<void> {
    if (this.passwordForm.invalid) {
      this.passwordForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;
    this.successMessage = '';
    this.errorMessage = '';

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      this.successMessage = 'Mot de passe modifié avec succès !';
      this.passwordForm.reset();
      
      setTimeout(() => {
        this.successMessage = '';
      }, 3000);
    } catch (error) {
      this.errorMessage = 'Erreur lors de la modification du mot de passe';
    } finally {
      this.isSubmitting = false;
    }
  }

  toggleTwoFactor(): void {
    this.twoFactorEnabled = !this.twoFactorEnabled;
    // Ici, implémenter la logique d'activation/désactivation 2FA
  }

  revokeSession(index: number): void {
    if (confirm('Êtes-vous sûr de vouloir révoquer cette session ?')) {
      this.activeSessions.splice(index, 1);
      this.sessionsActive = this.activeSessions.length;
    }
  }

  revokeAllSessions(): void {
    if (confirm('Êtes-vous sûr de vouloir révoquer toutes les autres sessions ?')) {
      this.activeSessions = this.activeSessions.filter(s => s.current);
      this.sessionsActive = this.activeSessions.length;
    }
  }

  getTimeAgo(date: Date): string {
    const now = new Date();
    const diffMs = now.getTime() - new Date(date).getTime();
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'À l\'instant';
    if (diffMins < 60) return `Il y a ${diffMins} min`;
    
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `Il y a ${diffHours}h`;
    
    const diffDays = Math.floor(diffHours / 24);
    return `Il y a ${diffDays}j`;
  }

  hasError(field: string): boolean {
    const control = this.passwordForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  getErrorMessage(field: string): string {
    const control = this.passwordForm.get(field);
    
    if (!control || !control.errors) {
      return '';
    }

    if (control.errors['required']) {
      return 'Ce champ est requis';
    }
    
    if (control.errors['minlength']) {
      return `Minimum ${control.errors['minlength'].requiredLength} caractères`;
    }

    if (control.errors['passwordStrength']) {
      return 'Le mot de passe doit contenir au moins une majuscule, une minuscule, un chiffre et un caractère spécial';
    }

    return '';
  }
}