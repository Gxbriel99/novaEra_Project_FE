import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AssistenApiServiceService } from 'src/app/service/assisten-api-service.service';

@Component({
  selector: 'menuCustom',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss']
})

export class MenuComponent implements OnInit {

  RequestForm!: FormGroup;
  files: File[] = [];

  constructor(private form: FormBuilder, private api: AssistenApiServiceService) { }

  ngOnInit(): void {
    this.RequestForm = this.form.group({

      name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(255)]],
      surname: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(255)]],
      object: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(255)]],
      email: ['', [Validators.required, Validators.email, Validators.maxLength(255)]],
      description: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(500)]],
      attachments: [''],
    });
  }

  // Acquisizione dei file dal change event
  onFileChange(event: any) {
    this.files = []; // Resetta l'array per i nuovi file

    if (event.target.files.length > 0) {
      const fileList: FileList = event.target.files;

      this.files = Array.from(fileList);
    }

  }

  // Rimozione del file e pulizia dell'input HTML
  removeFile(index: number) {
    this.files.splice(index, 1);

    const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
  }

  openTicket() {
    // Forza la validazione di tutti i campi
    this.RequestForm.markAllAsTouched();

    if (this.RequestForm.invalid) {
      console.log('Attenzione: Form non valido! Controlla i campi.');
      return;
    }

    // 1. Inizializza FormData (necessario per l'upload di file)
    const formData = new FormData();
    const formValue = this.RequestForm.getRawValue();

    // 2. Aggiungi i campi di testo
    Object.keys(formValue).filter(key => key !== 'attachments').forEach(key => {
      formData.append(key, formValue[key] || '');
    });

    // 3. Aggiungi i file (attachments)
    this.files.forEach((file: File) => {
      // ⚠️ CRUCIALE: 'attachments[]' è il formato corretto per un array di file
      formData.append('attachments[]', file, file.name);
    });

    console.log('Ticket pronto per l\'invio (FormData creato).');

    // 4. Esegui la chiamata API con FormData
    this.api.sendRequest(formData).subscribe({
      next: (response) => {
        console.log('Richiesta inviata con successo!', response);
        // Logica per successo: reset form, chiusura modale, ecc.
      },
      error: (err) => {
        console.error('Errore durante l\'invio al backend:', err);
        // Gestione degli errori API
      }
    });
  }
}
