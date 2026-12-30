import { publicApi } from "@/lib/public-api";
import type { Centre } from "@/interfaces/location.interface";
import { RecordList, RecordRow } from "./record-list";

const mapUrl = (c: Centre) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${c.community}, Rivers State, Nigeria`)}`;

/** Shows every centre unless given a `list`. */
export async function CentreRows({ list, showHours = false }: { list?: Centre[]; showHours?: boolean }) {
  const centres = list ?? (await publicApi.get<Centre[]>("/centres"));
  return (
    <RecordList>
      {centres.map((c) => (
        // The map opens on the community, because exact addresses are not confirmed yet.
        <RecordRow key={c.id} title={c.name} subtitle={`${c.lga} LGA. Address to be confirmed.`} detail={showHours ? (c.status === "CLOSED" ? "Closed for now" : "Hours to be confirmed") : undefined} href={mapUrl(c)} linkLabel="View area" />
      ))}
    </RecordList>
  );
}
