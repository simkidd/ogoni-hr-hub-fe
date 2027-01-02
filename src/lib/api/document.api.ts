import { api } from "@/lib/api-client";
import type { DocumentType, MyDocument } from "@/interfaces/document.interface";

export const documentApi = {
  mine: () => api.get<MyDocument[]>("/documents/mine"),
  upload: ({
    type,
    file,
    fundingApplicationId,
  }: {
    type: DocumentType;
    file: File;
    fundingApplicationId?: string;
  }) => {
    const form = new FormData();
    form.append("type", type);
    if (fundingApplicationId)
      form.append("fundingApplicationId", fundingApplicationId);
    form.append("file", file);
    return api.upload<MyDocument>("/documents", form);
  },
  remove: (id: string) => api.delete(`/documents/${id}`),
};
