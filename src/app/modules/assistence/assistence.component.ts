import { Component, OnDestroy } from '@angular/core'; // ⬅️ Rimossi gli import inutilizzati (ElementRef, ViewChild, ViewChildren)
import { map, Subject, takeUntil } from 'rxjs';
import { AssistenApiServiceService } from 'src/app/service/assisten-api-service.service';
import { TTicket } from 'src/app/utilities/type/ticket.Type';

@Component({
  selector: 'app-assistence',
  templateUrl: './assistence.component.html',
  styleUrls: ['./assistence.component.scss']
})
export class AssistenceComponent implements OnDestroy {

  // Variabili di stato per la navigazione
  showEmail: boolean = false;
  showTickets: boolean = false;
  showTicketsAssistence:boolean=false

  // Questa variabile è legata all'input tramite [(ngModel)]
  userEmail: string = '';

  //lista dei ticket
  tickets: TTicket[] = [];
  assistenceTicket: TTicket[] = [];

  loading: boolean = false; //spinner

  distruttore$ = new Subject<void>();


  constructor(private api: AssistenApiServiceService) { }

  ngOnDestroy(): void {
    this.distruttore$.next()
    this.distruttore$.complete()
  }

  showEmailSection(): void {
    this.showEmail = true;
    this.showTickets = false;
  }

  hideEmailSection(): void {
    this.showEmail = false;
    this.showTickets = false;
    this.userEmail = ''; // Pulisci l'email
    this.tickets=[]
  }

  hideAssistenceSection(): void {
    this.showTicketsAssistence= false
  }
  
  showTicketSection(): void {
    this.showEmail = false;
    this.showTickets = !this.showTickets;
  }
  
  showTicketAssistenceSection(): void {
    this.showEmail = false;
    this.showTicketsAssistence = !this.showTicketsAssistence;
    this.loading = true;
    this.getAssistenceTicket()
  }

  // startNewChat(): void {
  //   this.showEmail = false;
  //   this.showTickets = false;
  //   this.userEmail = '';


  // }

  serchTickets(): void {
    this.showEmail = false;
    this.showTickets = true;
    this.loading = true;   
    this.getTicket(this.userEmail)

  }

  getTicket(email: string): void {
    const payload ={
      email: email
    }
    this.api.getTicket(payload).pipe(
      map((tickets: TTicket[]) => {
        if (!tickets) return []
        return tickets.map(ticket => ({
          idTicket: ticket.idTicket,
          description: ticket.description,
          created_at: ticket.created_at,
        }));
      }),
      takeUntil(this.distruttore$)
    ).subscribe({
      next: (x) => {
        console.log('Dati grezzi dal backend:', x);
        this.tickets = x || [];
      },
      error: (err) => {
        this.loading = false;
        this.tickets = [];
        console.warn('Errore durante il recupero dei ticket:', err);
      },
      complete: () => {
        this.loading = false;
        console.log('Recupero ticket completato.');
      }
    });
  }
  
  getAssistenceTicket(): void {
    this.api.getTicketAssistence().pipe(
      takeUntil(this.distruttore$)
    ).subscribe({
      next: (x) => {
        console.log('Dati grezzi dal backend:', x);
        this.assistenceTicket = x || [];
      },
      error: (err) => {
        this.loading = false;
        this.assistenceTicket = [];
        console.warn('Errore durante il recupero dei ticket:', err);
      },
      complete: () => {
        this.loading = false;
        console.log('Recupero ticket completato.');
      }
    });
  }
}