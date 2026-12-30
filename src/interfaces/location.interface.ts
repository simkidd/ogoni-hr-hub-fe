export interface Place {
  community: string | null;
  lga: string | null;
}

export interface Lga {
  id: string;
  name: string;
  communities: { id: string; name: string }[];
}

export interface Centre extends Place {
  id: string;
  name: string;
  status: "OPEN" | "LIMITED" | "CLOSED";
}
