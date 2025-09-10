import data from "../../../public/sample_data.json";

export async function GET() {
  return new Response(JSON.stringify(data), { headers: { "Content-Type": "application/json" } });
}