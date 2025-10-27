# Frontend

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 16.2.16.


#ISTRUZIONI

-Assicurarsi di aver installato tutte le dipendenze tramite il comando da terminale npm i
-lanciare il server col comando ng serve da terminale ( ng serve ) e navigare all'indirizzo http://localhost:4200/
-Il progetto e' composto da 5 moduli lazy loading (homepage,assistence e chat),2 component(menu e footer)
-Progetto responsive

-componenti presi dalla libreria DaisyUI

#Logica 

nel compont meniu possiamo trovare la logica del primo form per l'invio di un ticket di assistenza al be tramite un api restfull dichiarata nelle serviice

-nel module assistence simuliamo il login gestendo i due possibi accesi autenticati,nel caso di un utente cerchiamo tutti i ticket che ha aperto mentre se e' l'asssistenza la facciamo accedere alla lista dei ticket

-stesso agionamento per la chat che verebbe gestita in base al token dell' utente, in questo caso simuliamo le due facciate .

