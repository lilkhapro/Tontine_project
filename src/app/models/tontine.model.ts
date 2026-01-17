export interface Participant {
  id: string;
  lastName: string;
  firstName: string;
}

export interface Draw {
  id: string;
  participantId: string;
  participantName: string;
  month: number; // 1 to 5
  amount: number; // Fixed 800,000
  date: Date;
}
