import { api } from "@/lib/api-client";
import type { BusinessInput } from "@/interfaces/business.interface";
import type {
  Account,
  AccountFilter,
  BusinessFilter,
  EmployerFilter,
  ManagedBusiness,
  ManagedEmployer,
  PeopleFilter,
  Person,
  RegisterPersonInput,
} from "@/interfaces/directory.interface";

/** The staff lists of people, businesses, employers and accounts. */
export const directoryApi = {
  people: (filter: PeopleFilter) => api.page<Person>("/people", filter),
  businesses: (filter: BusinessFilter) =>
    api.page<ManagedBusiness>("/businesses/manage", filter),
  employers: (filter: EmployerFilter) =>
    api.page<ManagedEmployer>("/employers", filter),
  accounts: (filter: AccountFilter) => api.page<Account>("/users", filter),
  registerPerson: (input: RegisterPersonInput) => api.post("/people", input),
  registerBusiness: (
    input: BusinessInput & { ownerId: string; centreId: string },
  ) => api.post("/businesses/register", input),
  setAccountStatus: ({ id, status }: Pick<Account, "id" | "status">) =>
    api.patch(`/users/${id}/status`, { status }),
};
