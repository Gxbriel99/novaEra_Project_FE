export interface ChatMessage {
    message: string | null;
    response: string | null;
    idAttachment: string | null;
}

export interface messageAttachment {
  idTicket:string,
  fileName:string,
  path:string,
  type:string  
}

export interface msg {
    idTicket:string,
    message:string,
    attachments?:messageAttachment[]
}