import type { FormSubmission } from "@/app/types/formSubmission";

export type DemoSubmission = Omit<FormSubmission, "submittedAt" | "updatedAt"> & {
  _id: string;
  submittedAt: string;
};

export const demoSubmissions: DemoSubmission[] = [
  {
    _id: "demo-general-enquiry",
    category: "general_enquiry",
    formKey: "general_enquiry_popup",
    pageUrl: "https://gsit-pink.vercel.app/acronis-partner-dubai",
    contact: { name: "Maya Thomas", email: "maya@example.com", phone: "+971 50 123 4567", company: "Northstar Trading" },
    answers: [{ key: "interest", label: "I'm interested in", value: "Backup health review" }],
    status: "new",
    submittedAt: "2026-11-27T08:30:00.000Z",
  },
  {
    _id: "demo-product-enquiry",
    category: "product_enquiry",
    formKey: "fortinet_tabbed_enquiry",
    pageUrl: "https://gsit-pink.vercel.app/fortinet-firewall-products",
    contact: { name: "Omar Khalid", email: "omar@example.com", phone: "+971 55 222 3344", company: "Crescent Logistics" },
    answers: [
      { key: "enquiry_type", label: "What do you need?", value: "Licence renewal" },
      { key: "current_model", label: "Current FortiGate model", value: "FortiGate 100F" },
      { key: "serial_numbers", label: "Serial number(s)", value: "FGT60FTK-DEMO-01" },
      { key: "expiry", label: "Current licence expiry", value: "2027-03" },
      { key: "message", label: "Anything else we should know?", value: "Please send a renewal quote." },
    ],
    status: "in_progress",
    submittedAt: "2026-11-27T07:15:00.000Z",
  },
  {
    _id: "demo-callback",
    category: "callback_request",
    formKey: "it_amc_hero_callback",
    pageUrl: "https://gsit-pink.vercel.app/it-amc-dubai",
    contact: { name: "Sara Ahmed", email: "sara@example.com", phone: "+971 52 444 7788", company: "Blue Palm Clinic" },
    answers: [{ key: "users", label: "Number of users", value: "26 - 50" }],
    status: "contacted",
    submittedAt: "2026-11-26T13:05:00.000Z",
  },
  {
    _id: "demo-barco-demo",
    category: "demo_request",
    formKey: "barco_demo_request",
    pageUrl: "https://gsit-pink.vercel.app/barco-product-demo",
    contact: { name: "Daniel George", email: "daniel@example.com", phone: "+971 56 555 1200", company: "Vertex Design" },
    answers: [
      { key: "emirate", label: "Location", value: "Dubai" },
      { key: "products", label: "Products you're interested in", value: ["ClickShare Conference (CX-20, CX-30, CX-50)", "ClickShare Hub"] },
      { key: "date", label: "Preferred date", value: "2026-12-04" },
      { key: "time", label: "Preferred time", value: "10:00 – 11:00 am" },
      { key: "job", label: "Job title", value: "IT Manager" },
    ],
    status: "new",
    submittedAt: "2026-11-26T10:20:00.000Z",
  },
  {
    _id: "demo-consultation",
    category: "consultation_request",
    formKey: "meeting_room_consultation",
    pageUrl: "https://gsit-pink.vercel.app/meeting-room",
    contact: { name: "Layla Hassan", email: "layla@example.com", phone: "+971 58 101 2020", company: "Meridian Finance" },
    answers: [
      { key: "contract", label: "Current contract ends", value: "3-6 months" },
      { key: "users", label: "Number of users", value: "26-100" },
      { key: "message", label: "What isn't working today?", value: "We are planning three new meeting rooms." },
    ],
    status: "closed",
    submittedAt: "2026-11-25T09:45:00.000Z",
  },
];
