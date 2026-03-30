"use client";
import { useState } from "react";

export default function PackingListPage() {
  const [destination, setDestination] = useState("");
  const [climate, setClimate] = useState("");
  const [activities, setActivities] = useState("");
  const [duration, setDuration] = useState("");
  const [travelers, setTravelers] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleGenerate(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `You are a travel packing expert. Generate a smart, organized packing list for:

- Destination: ${destination}
- Climate/Season: ${climate}
- Planned Activities: ${activities}
- Trip Duration: ${duration}
- Number of Travelers: ${travelers || "1"}

Provide a comprehensive packing list organized by category:
1. Clothing — Weather-appropriate clothing, quantities, laundry tips
2. Footwear — Shoes for different activities and terrain
3. Toiletries & Personal Care — Travel-size, liquid rules, climate-specific
4. Electronics — Adapters, chargers, power bank, universal adapter
5. Travel Documents — Passport, visas, copies, insurance docs, tickets
6. Health & Medicine — Prescription meds, first aid kit, vaccines, mosquito protection
7. Outdoor & Activity Gear — Hiking, diving, skiing gear specific to activities
8. Comfort & Convenience — Neck pillow, earplugs, eye mask, packing cubes
9. Security — Money belt, locks, anti-theft bag, copies of important docs
10. Weather-Specific Extras — Rain gear, sun protection, cold weather layers

Also include a "Rip Up List" (things beginners always pack but never use) and a "Must-Have List" of often-forgotten items. Format as markdown with checkboxes ( [ ] ) for each item.`,
        }),
      });
      const data = await res.json();
      setOutput(data.result || data.error || "An error occurred.");
    } catch {
      setOutput("Failed to connect to the server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2" style={{ color: "hsl(120, 70%, 45%)" }}>
            Smart Packing List Generator
          </h1>
          <p className="text-gray-400">Get a weather-smart, activity-specific packing list for any trip</p>
        </div>

        <form onSubmit={handleGenerate} className="bg-gray-800 rounded-2xl p-6 space-y-4 shadow-xl mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-300 mb-1">Destination</label>
              <input value={destination} onChange={e => setDestination(e.target.value)} required placeholder="e.g. Patagonia, Iceland" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:border-green-400 transition" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Climate / Season</label>
              <select value={climate} onChange={e => setClimate(e.target.value)} required className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-green-400 transition">
                <option value="">Select climate</option>
                <option value="Tropical hot & humid">Tropical (hot & humid)</option>
                <option value="Desert hot & dry">Desert (hot & dry)</option>
                <option value="Mediterranean warm">Mediterranean (warm)</option>
                <option value="Temperate mild">Temperate (mild)</option>
                <option value="Continental cold winters">Continental (cold winters)</option>
                <option value="Arctic / Polar cold">Arctic / Polar (freezing)</option>
                <option value="Highland / Mountain cool">Highland / Mountain (cool)</option>
                <option value="Monsoon rainy season">Monsoon / Rainy season</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm text-gray-300 mb-1">Planned Activities</label>
              <input value={activities} onChange={e => setActivities(e.target.value)} required placeholder="e.g. Hiking, fine dining, beach days, city sightseeing" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:border-green-400 transition" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Trip Duration</label>
              <select value={duration} onChange={e => setDuration(e.target.value)} required className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-green-400 transition">
                <option value="">Select duration</option>
                <option value="Weekend (2-3 days)">Weekend (2-3 days)</option>
                <option value="Short trip (4-6 days)">Short trip (4-6 days)</option>
                <option value="One week (7 days)">One week (7 days)</option>
                <option value="10-14 days">10-14 days</option>
                <option value="2-3 weeks">2-3 weeks</option>
                <option value="1 month+">1 month+</option>
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1">Number of Travelers</label>
              <input type="number" min="1" value={travelers} onChange={e => setTravelers(e.target.value)} placeholder="1" className="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2.5 text-white placeholder-gray-400 focus:outline-none focus:border-green-400 transition" />
            </div>
          </div>
          <button type="submit" disabled={loading} className="w-full py-3 rounded-lg font-semibold text-white transition hover:opacity-90 disabled:opacity-50" style={{ backgroundColor: "hsl(120, 70%, 45%)" }}>
            {loading ? "Generating Packing List..." : "Generate Packing List"}
          </button>
        </form>

        {output && (
          <div className="bg-gray-800 rounded-2xl p-6 shadow-xl">
            <h2 className="text-xl font-semibold mb-4" style={{ color: "hsl(120, 70%, 45%)" }}>Your Packing List</h2>
            <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">{output}</div>
          </div>
        )}
      </div>
    </div>
  );
}
