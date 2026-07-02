export async function fetchSalesData() 
{
  const res = await fetch('https://api.npoint.io/4ec663ee1f9774ff6de4');
  if (!res.ok) throw new Error('Failed to fetch sales data');
  return res.json();
}