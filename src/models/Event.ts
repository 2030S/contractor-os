export interface Event {
  id: string;

  message: string;

  time: string;

  createdAt: Date;

  pinned: boolean;

  deleted: boolean;
}