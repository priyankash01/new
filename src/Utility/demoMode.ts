export const DEMO_MODE = true;

const base64UrlEncode = (obj: any) => {
  return btoa(JSON.stringify(obj))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
};

export const createDemoToken = (payload: any) => {
  const header = { alg: "HS256", typ: "JWT" };
  return `${base64UrlEncode(header)}.${base64UrlEncode(payload)}.demo-signature`;
};

export const getDemoUserByRole = (role: string) => {
  const upperRole = role.toUpperCase();

  if (upperRole === "ADMIN") {
    return {
      id: 1,
      name: "Admin User",
      email: "admin@demo.com",
      role: "ADMIN",
      profileId: 101,
    };
  }

  if (upperRole === "DOCTOR") {
    return {
      id: 2,
      name: "Dr. Sarah Johnson",
      email: "doctor@demo.com",
      role: "DOCTOR",
      profileId: 102,
    };
  }

  return {
    id: 3,
    name: "Priyanka",
    email: "patient@demo.com",
    role: "PATIENT",
    profileId: 103,
  };
};

export const demoAppointments: any[] = [
  {
    id: 1,
    patientName: "Priyanka",
    doctorName: "Dr. Sarah Johnson",
    doctorId: "1",
    reason: "General Checkup",
    appointmentTime: "2026-04-07T10:00:00",
    status: "SCHEDULED",
    notes: "-"
  },
  {
    id: 2,
    patientName: "Priyanka",
    doctorName: "Dr. Michael Lee",
    doctorId: "2",
    reason: "Fever",
    appointmentTime: "2026-04-07T12:30:00",
    status: "SCHEDULED",
    notes: "-"
  },
];

export const demoPatients = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    address: "Delhi",
    bloodGroup: "A_POSITIVE",
  },
  {
    id: 2,
    name: "Emily Davis",
    email: "emily@example.com",
    address: "Noida",
    bloodGroup: "B_POSITIVE",
  },
];

export const demoDoctors = [
  {
    id: 1,
    name: "Dr. Sarah Johnson",
    email: "sarah@example.com",
    address: "Delhi",
    specialization: "Cardiology",
    department: "Cardiology",
  },
  {
    id: 2,
    name: "Dr. Michael Lee",
    email: "michael@example.com",
    address: "Noida",
    specialization: "Neurology",
    department: "Neurology",
  },
];

export const demoPatientProfile = {
  id: 103,
  bloodGroup: "O_POSITIVE",
  address: "Delhi",
};

export const demoDoctorProfile = {
  id: 102,
  name: "Dr. Sarah Johnson",
  specialization: "Cardiology",
  department: "Cardiology",
  address: "Delhi",
};

export const demoReasonCounts = [
  { reason: "Fever", count: 4 },
  { reason: "Checkup", count: 3 },
  { reason: "Headache", count: 2 },
  { reason: "Other", count: 1 },
];

export const demoMonthlyCounts = [
  { month: "Jan", count: 4 },
  { month: "Feb", count: 8 },
  { month: "Mar", count: 6 },
  { month: "Apr", count: 10 },
  { month: "May", count: 7 },
  { month: "Jun", count: 9 },
];