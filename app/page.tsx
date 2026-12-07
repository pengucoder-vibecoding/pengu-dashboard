import { Sidebar } from "@/components/Sidebar";
import { Topbar } from "@/components/Topbar";
import { KpiCards } from "@/components/KpiCards";
import { RevenueChart } from "@/components/RevenueChart";
import { OrdersChart } from "@/components/OrdersChart";
import { OrdersTable } from "@/components/OrdersTable";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar />
      <div className="min-w-0 flex-1">
        <Topbar />
        <main className="space-y-6 p-4 md:p-8">
          <KpiCards />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="min-w-0 lg:col-span-2"><RevenueChart /></div>
            <OrdersChart />
          </div>
          <OrdersTable />
        </main>
      </div>
    </div>
  );
}
