import SalesChart from './components/SalesChart';
import { fetchSalesData } from './lib/fetchSales';

export default async function Home() 
{
  const salesData = await fetchSalesData();
  const TypedSalesChart = SalesChart as React.ComponentType<{ data: any }>;

  return (
    <main className="min-h-screen bg-slate-800 p-8">
      <h1 className="text-3xl font-bold mb-8 text-center text-white">Sales Dashboard</h1>
      <TypedSalesChart data={salesData} />
    </main>
  );
}