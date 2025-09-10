
export interface Group {
  id: number;
  students: (string | null)[];
}

export type MessageType = 'success' | 'error' | 'info';

export interface Message {
  text: string;
  type: MessageType;
}
