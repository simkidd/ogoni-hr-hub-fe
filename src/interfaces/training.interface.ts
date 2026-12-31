export interface Training {
  id: string;
  title: string;
  provider: string;
  description: string;
  location: string | null;
  places: number | null;
  startsAt: string | null;
  endsAt: string | null;
  closesAt: string | null;
}

export interface TrainingApplication {
  id: string;
  status: "SUBMITTED" | "SHORTLISTED" | "ACCEPTED" | "REJECTED" | "WITHDRAWN";
  submittedAt: string;
  training: Training;
}
