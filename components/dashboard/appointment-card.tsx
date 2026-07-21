import { CalendarCheck } from "lucide-react";
import { nextAppointment } from "@/lib/data/user";

export function AppointmentCard() {
  return (
    <div className="rounded-2xl bg-soft-beige p-6">
      <CalendarCheck className="h-6 w-6 text-forest" />
      <h2 className="mt-4 text-sm font-medium text-charcoal/60">
        Next doctor&apos;s appointment
      </h2>
      <p className="mt-1 text-lg font-semibold text-charcoal">
        {nextAppointment.title}
      </p>
      <p className="text-charcoal/70">{nextAppointment.date}</p>
      <p className="text-charcoal/70">{nextAppointment.location}</p>
    </div>
  );
}
