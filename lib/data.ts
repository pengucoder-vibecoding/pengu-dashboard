// Example data only. Replace with your own API.
// Raw numbers here; formatting lives in lib/format.ts.
export const kpis = [
  { label: "Revenue", value: 48290, format: "currency", change: 12.4 },
  { label: "Orders", value: 1284, format: "number", change: 8.1 },
  { label: "Customers", value: 932, format: "number", change: -2.3 },
  { label: "Conversion", value: 0.032, format: "percent", change: 0.4 },
] as const;

export const revenueByMonth = [
  { month: "Jan", value: 2900 }, { month: "Feb", value: 3100 }, { month: "Mar", value: 3600 },
  { month: "Apr", value: 3400 }, { month: "May", value: 3900 }, { month: "Jun", value: 4200 },
  { month: "Jul", value: 4100 }, { month: "Aug", value: 4500 }, { month: "Sep", value: 4300 },
  { month: "Oct", value: 4700 }, { month: "Nov", value: 5100 }, { month: "Dec", value: 5400 },
];

export const ordersByWeekday = [
  { day: "Mon", value: 160 }, { day: "Tue", value: 182 }, { day: "Wed", value: 201 },
  { day: "Thu", value: 176 }, { day: "Fri", value: 230 }, { day: "Sat", value: 198 }, { day: "Sun", value: 137 },
];

export type OrderStatus = "Paid" | "Pending" | "Refunded";

export const recentOrders: { id: string; customer: string; date: string; amount: number; status: OrderStatus }[] = [
  { id: "#1048", customer: "Lan Nguyen", date: "2026-12-06", amount: 129, status: "Paid" },
  { id: "#1047", customer: "Minh Tran", date: "2026-12-06", amount: 58, status: "Pending" },
  { id: "#1046", customer: "An Pham", date: "2026-12-05", amount: 240, status: "Paid" },
  { id: "#1045", customer: "Huy Le", date: "2026-12-05", amount: 75, status: "Refunded" },
  { id: "#1044", customer: "Thao Vo", date: "2026-12-04", amount: 312, status: "Paid" },
  { id: "#1043", customer: "Khanh Do", date: "2026-12-04", amount: 44, status: "Pending" },
  { id: "#1042", customer: "Mai Bui", date: "2026-12-03", amount: 189, status: "Paid" },
  { id: "#1041", customer: "Quang Ho", date: "2026-12-03", amount: 96, status: "Paid" },
];

export const navLinks = ["Overview", "Orders", "Products", "Customers", "Settings"];
