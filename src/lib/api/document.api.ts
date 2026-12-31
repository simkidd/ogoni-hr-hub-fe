import { api } from "@/lib/api-client";
import type { DocumentType, MyDocument } from "@/interfaces/document.interface";

export const documentApi = {
  mine: () => api.get<MyDocument[]>("/documents/mine"),
  upload: ({ type, file }: { type: DocumentType; file: File }) => {
    const form = new FormData();
    form.append("type", type);
    form.append("file", file);
    return api.upload<MyDocument>("/documents", form);
  },
  remove: (id: string) => api.delete(`/documents/${id}`),
};
