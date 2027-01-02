"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { FormModal, ModalForm } from "@/components/ui/form-modal";
import {
  useCreateBusiness,
  useUpdateBusiness,
} from "@/hooks/mutations/use-save-business";
import { useLocations } from "@/hooks/queries/use-locations";
import { useProfile } from "@/hooks/queries/use-profile";
import { useApplicant } from "@/hooks/use-applicant";
import type { MyBusiness } from "@/interfaces/business.interface";
import type { MyProfile } from "@/interfaces/profile.interface";
import {
  businessDefaults,
  BusinessFields,
  businessSchema,
  type BusinessValues,
} from "./business-fields";

/** Adds a business, or edits the one in `open`. Artisans add their trade, which is kept the same way. */
export function BusinessModal({
  open,
  onClose,
  onSaved,
}: {
  open: { business?: MyBusiness } | null;
  onClose: () => void;
  onSaved?: (business: MyBusiness) => void;
}) {
  const locations = useLocations();
  const profile = useProfile();
  const { noun } = useApplicant();
  return (
    <FormModal
      open={!!open}
      onClose={onClose}
      title={
        open?.business
          ? `Edit ${open.business.name}`
          : noun === "trade"
            ? "Add your trade"
            : "Add a business"
      }
      text={
        open?.business
          ? "Customers and funders see these details."
          : `An officer checks each new ${noun}.`
      }
    >
      {/* The list of communities must be there first, or the chosen one is lost. */}
      {open && locations.data && profile.data && (
        <BusinessForm
          business={open.business}
          defaults={
            noun === "trade" ? fromWorkCard(profile.data) : businessDefaults()
          }
          noun={noun}
          onClose={onClose}
          onSaved={onSaved}
        />
      )}
    </FormModal>
  );
}

/** What an artisan already told us. The trade stays out of the directory unless they choose otherwise. */
const fromWorkCard = ({
  fullName,
  communityId,
  work,
}: MyProfile): BusinessValues => ({
  ...businessDefaults(),
  name: fullName,
  category: work?.occupation ?? "",
  communityId: communityId ?? "",
  yearsOperating: work?.yearsExperience?.toString() ?? "",
  isPublic: false,
});

function BusinessForm({
  business,
  defaults,
  noun,
  onClose,
  onSaved,
}: {
  business?: MyBusiness;
  defaults: BusinessValues;
  noun: "business" | "trade";
  onClose: () => void;
  onSaved?: (business: MyBusiness) => void;
}) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(businessSchema),
    defaultValues: business ? businessDefaults(business) : defaults,
  });
  const create = useCreateBusiness();
  const update = useUpdateBusiness();
  const renamed =
    business?.verification === "VERIFIED" &&
    watch("name").trim() !== business.name;
  const Noun = noun === "trade" ? "Trade" : "Business";
  const saved = (message: string) => ({
    onSuccess: (result: MyBusiness) => {
      toast.success(message);
      onSaved?.(result);
      onClose();
    },
  });
  return (
    <ModalForm
      submitLabel={business ? "Save changes" : `Add ${noun}`}
      pending={create.isPending || update.isPending}
      onCancel={onClose}
      onSubmit={handleSubmit((v) =>
        business
          ? update.mutate({ id: business.id, ...v }, saved(`${Noun} saved.`))
          : create.mutate(v, saved(`${Noun} added. An officer will check it.`)),
      )}
    >
      {renamed && (
        <p className="rounded border border-gold bg-[#fdf6e6] px-4 py-3 text-[15px] sm:col-span-2">
          A new name must be checked by an officer, so your verified badge goes
          away until then.
        </p>
      )}
      <BusinessFields register={register} errors={errors} noun={noun} />
    </ModalForm>
  );
}
