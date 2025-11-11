import { services } from "@/lib/data";
import { notFound } from "next/navigation";
import { BoostScheduleForm } from "./boost-form";

export default function BoostSchedulePage({ params }: { params: { serviceId: string } }) {
    const service = services.find(s => s.id === params.serviceId);

    if (!service) {
        notFound();
    }

    return <BoostScheduleForm service={service} />;
}
