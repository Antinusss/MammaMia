import { demoUser } from "@/lib/data/user";

export function GreetingHeader() {
  const firstName = demoUser.name.split(" ")[0];

  return (
    <div className="mb-8">
      <h1 className="text-3xl font-semibold text-charcoal">
        Good morning, {firstName}.
      </h1>
      <p className="mt-1 text-charcoal/70">
        {demoUser.child.name} is {demoUser.child.ageMonths} months old today.
      </p>
    </div>
  );
}
