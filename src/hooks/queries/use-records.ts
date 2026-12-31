import { useQuery } from "@tanstack/react-query";
import { recordApi } from "@/lib/api/record.api";
import type {
  BusinessRecord,
  EmployerRecord,
  PersonRecord,
} from "@/interfaces/record.interface";

export const usePersonRecord = (id: string) =>
  useQuery({
    queryKey: ["records", "person", id],
    queryFn: () => recordApi.person(id),
  });

export const useBusinessRecord = (id: string) =>
  useQuery({
    queryKey: ["records", "business", id],
    queryFn: () => recordApi.business(id),
  });

export const useEmployerRecord = (id: string) =>
  useQuery({
    queryKey: ["records", "employer", id],
    queryFn: () => recordApi.employer(id),
  });

/** The same records, for what all three kinds share. */
export const useRecord = (
  type: "person" | "business" | "employer",
  id: string,
) =>
  useQuery<PersonRecord | BusinessRecord | EmployerRecord>({
    queryKey: ["records", type, id],
    queryFn: () => recordApi[type](id),
  });
