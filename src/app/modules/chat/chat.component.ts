import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { map, Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { ChatApiService } from 'src/app/service/chat-api.service';
// Assumiamo che ChatMessage e messageAttachment siano importati correttamente
import { ChatMessage, messageAttachment } from 'src/app/utilities/interface/chatMessage.interface';


@Component({
  selector: 'app-chat',
  templateUrl: './chat.component.html',
  styleUrls: ['./chat.component.scss']
})
export class ChatComponent implements OnInit, OnDestroy {
  chat: ChatMessage[] = [];
  newMessage: string = '';
  selectedFiles: File[] = [];
  distruttore$ = new Subject<void>();

  constructor(private api: ChatApiService, private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.getChat();
  }

  ngOnDestroy(): void {
    this.distruttore$.next();
    this.distruttore$.complete();
  }

  getChat(): void {
    const idTicket: string | null = this.route.snapshot.paramMap.get('idTicket');

    this.api.getChat(idTicket).pipe(
      map((chat: ChatMessage[]) => {
        if (!chat) return [];
        return chat.map(x => ({

          message: x.message,
          response: x.response,
          idAttachment: x.idAttachment,
        } as ChatMessage));
      }),
      takeUntil(this.distruttore$)

    ).subscribe({
      next: (chat: ChatMessage[]) => {
        console.log('Messaggi chat trasformati e caricati:', chat);
        this.chat = chat || [];
      },
      error: (err) => {
        this.chat = [];
        console.warn('Errore durante il recupero dei messaggi di chat:', err);
      },
      complete: () => {
        console.log('Recupero chat completato.');
      }
    });
  }


  sendMessage() {
    const idTicket: string | null = this.route.snapshot.paramMap.get('idTicket');
    const messageText = this.newMessage.trim();

    if (!messageText && this.selectedFiles.length === 0) {
      return;
    }

    const formData = new FormData();
    formData.append('idTicket', idTicket || '');
    formData.append('message', messageText);

    if (this.selectedFiles.length > 0) {
      this.selectedFiles.forEach((file) => {
        // La chiave 'attachments[]' è cruciale per il backend Laravel
        formData.append('attachments[]', file, file.name);
      });
    }

    this.api.sendMessage(formData).pipe(
      takeUntil(this.distruttore$)
    ).subscribe({
      next: (response) => {
        console.log('Invio completato con successo!', response);
        this.newMessage = '';
        this.selectedFiles = [];
        this.getChat();
      },
      error: (err) => {
        console.error('Errore durante l\'invio del messaggio:', err);
      }
    });
  }



  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files) {
      // 2. ITERA sui file selezionati e aggiungili all'array
      for (let i = 0; i < input.files.length; i++) {
        this.selectedFiles.push(input.files[i]);
      }
    }
    console.log('File Selezionati:', this.selectedFiles);

    // Assicurati che l'input file HTML supporti la selezione multipla
    // e pulisci il suo valore dopo la selezione
    input.value = '';
  }

  // removeFile(fileToRemove: File): void {
  //   this.selectedFiles = this.selectedFiles.filter(file => file !== fileToRemove);
  // }

}