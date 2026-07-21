export interface DemoChild {
  name: string;
  ageMonths: number;
}

export interface DemoUser {
  name: string;
  age: number;
  city: string;
  child: DemoChild;
}

export interface Appointment {
  title: string;
  date: string;
  location: string;
}

export const demoUser: DemoUser = {
  name: "Emily Johnson",
  age: 32,
  city: "London",
  child: { name: "Emma", ageMonths: 8 },
};

export const nextAppointment: Appointment = {
  title: "8-month checkup",
  date: "Thursday, July 24",
  location: "Dr. Patel — London Family Clinic",
};
