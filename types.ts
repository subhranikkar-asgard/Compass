
export enum Sender {
  Compass = 'compass',
  User = 'user'
}

export interface Message {
  id: string;
  sender: Sender;
  text: string;
  timestamp: number;
}

export interface CrisisResource {
  name: string;
  contact: string;
  description: string;
}
