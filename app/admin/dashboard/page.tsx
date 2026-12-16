
"use client";

import { useState } from "react";
import {
  LayoutDashboard, Scissors, CalendarDays, Users, Images,
  ChartNoAxesCombined, Settings, Search, Bell, Plus,
  TrendingUp, Menu, X, ArrowUpRight, Sparkles, Clock,
  MoreHorizontal
} from "lucide-react";

const gradient = "bg-gradient-to-r from-red-800 to-pink-300";

const navigation = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Services", icon: Scissors },
  { name: "Bookings", icon: CalendarDays },
  { name: "Customers", icon: Users },
  { name: "Gallery", icon: Images },
  { name: "Analytics", icon: ChartNoAxesCombined },
  { name: "Settings", icon: Settings },
];

const stats = [
  { label: "Total Revenue", value: "R48,250", change: "+12.8%", icon: TrendingUp },
  { label: "Appointments", value: "128", change: "+8.2%", icon: CalendarDays },
  { label: "Customers", value: "342", change: "+15.4%", icon: Users },
  { label: "Active Services", value: "24", change: "Available", icon: Scissors },
];

const bookings = [
  { name: "Amanda Johnson", service: "Wig Installation", time: "09:00 AM", status: "Confirmed" },
  { name: "Sarah Williams", service: "Nail Artistry", time: "10:30 AM", status: "Pending" },
  { name: "Michael Brown", service: "Men's Haircut", time: "11:30 AM", status: "Confirmed" },
  { name: "Jessica Smith", service: "Knotless Braids", time: "01:00 PM", status: "Confirmed" },
];

export default function AdminDashboard() {
  const [active, setActive] = useState("Overview");
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#fff8fa] text-gray-900">

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 ${gradient} p-6 text-white shadow-xl transition-transform duration-300 lg:translate-x-0 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-12 flex items-center justify-between">
          <div>
            <h1 className="font-serif text-2xl tracking-wide">
              CHEZ MELOVE
            </h1>
            <p className="mt-1 text-[9px] tracking-[.35em] text-white/80">
              ADMINISTRATION
            </p>
          </div>

          <button
            className="lg:hidden"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <X />
          </button>
        </div>

        <p className="mb-4 text-[10px] uppercase tracking-[.25em] text-white/70">
          Workspace
        </p>

        <nav className="space-y-2">
          {navigation.map((item) => (
            <button
              key={item.name}
              onClick={() => {
                setActive(item.name);
                setMenuOpen(false);
              }}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm transition ${
                active === item.name
                  ? "bg-white text-red-900 shadow-lg"
                  : "text-white/90 hover:bg-white/20 hover:text-white"
              }`}
            >
              <item.icon size={18} />
              {item.name}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/30 bg-white/15 p-4 backdrop-blur-sm">
          <Sparkles className="mb-3 text-white" size={20} />
          <p className="text-sm font-semibold">Chez Melove CRM</p>
          <p className="mt-1 text-xs text-white/80">
            Your beauty business, in one place.
          </p>
        </div>
      </aside>

      {/* Mobile overlay */}
      {menuOpen && (
        <button
          aria-label="Close navigation"
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* Main */}
      <main className="min-h-screen lg:ml-64">

        {/* Header */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-pink-100 bg-white/95 px-5 backdrop-blur-xl sm:px-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMenuOpen(true)}
              className="text-red-900 lg:hidden"
              aria-label="Open menu"
            >
              <Menu size={23} />
            </button>

            <div>
              <p className="text-xs text-gray-400">
                Admin workspace /
              </p>
              <h2 className="font-serif text-xl">{active}</h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              aria-label="Search"
              className="hidden rounded-full bg-pink-50 p-3 text-red-800 transition hover:bg-pink-100 sm:block"
            >
              <Search size={18} />
            </button>

            <button
              aria-label="Notifications"
              className="relative rounded-full bg-pink-50 p-3 text-red-800 transition hover:bg-pink-100"
            >
              <Bell size={18} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-700" />
            </button>

            <div className={`flex h-10 w-10 items-center justify-center rounded-full ${gradient} text-sm font-bold text-white shadow-md`}>
              CM
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-[1500px] space-y-8 p-5 sm:p-8">

          {/* Welcome */}
          <section className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="bg-gradient-to-r from-red-800 to-pink-300 bg-clip-text text-xs font-bold uppercase tracking-[.25em] text-transparent">
                WELCOME BACK
              </p>

              <h1 className="mt-2 font-serif text-3xl sm:text-4xl">
                Your salon, your success.
              </h1>

              <p className="mt-2 text-sm text-gray-500">
                Here's what's happening at Chez Melove today.
              </p>
            </div>

            <button
              onClick={() => setActive("Bookings")}
              className={`flex items-center gap-2 rounded-full ${gradient} px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:shadow-lg hover:brightness-105`}
            >
              <Plus size={17} />
              New Booking
            </button>
          </section>

          {/* Statistics */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-pink-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">
                    {stat.label}
                  </span>

                  <div className={`rounded-xl ${gradient} p-2 text-white shadow-sm`}>
                    <stat.icon size={20} />
                  </div>
                </div>

                <div className="mt-5 flex items-end justify-between">
                  <h3 className="text-3xl font-semibold tracking-tight">
                    {stat.value}
                  </h3>

                  <span className="text-xs font-semibold text-red-800">
                    {stat.change}
                  </span>
                </div>
              </div>
            ))}
          </section>

          {/* Main content */}
          <section className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">

            {/* Revenue chart */}
            <div className="rounded-2xl border border-pink-100 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-xl">
                    Revenue Overview
                  </h3>
                  <p className="mt-1 text-xs text-gray-400">
                    Monthly performance · Demo data
                  </p>
                </div>

                <button className="rounded-full border border-pink-200 px-4 py-2 text-xs text-red-900 transition hover:bg-pink-50">
                  This month
                </button>
              </div>

              <div className="mt-8 flex h-52 items-end gap-3 sm:gap-5">
                {[35, 55, 42, 75, 58, 90, 65, 82, 48, 100, 72, 88].map(
                  (height, i) => (
                    <div
                      key={i}
                      className="group flex h-full flex-1 flex-col justify-end"
                    >
                      <div
                        style={{ height: `${height}%` }}
                        className={`w-full rounded-t-lg ${gradient} transition-all group-hover:brightness-110`}
                      />

                      <span className="mt-3 text-center text-[10px] text-gray-400">
                        {["J","F","M","A","M","J","J","A","S","O","N","D"][i]}
                      </span>
                    </div>
                  )
                )}
              </div>

              <p className="mt-5 text-xs text-gray-400">
                Illustrative revenue chart. Connect real sales data later.
              </p>
            </div>

            {/* Quick actions */}
            <div className={`rounded-2xl ${gradient} p-6 text-white shadow-md`}>
              <p className="text-xs uppercase tracking-[.25em] text-white/80">
                Quick Actions
              </p>

              <h3 className="mt-3 font-serif text-2xl">
                Manage your salon
              </h3>

              <div className="mt-7 space-y-3">
                {[
                  ["Add a service", "Services"],
                  ["View appointments", "Bookings"],
                  ["Manage gallery", "Gallery"],
                  ["View customers", "Customers"],
                ].map(([label, page]) => (
                  <button
                    key={label}
                    onClick={() => setActive(page)}
                    className="flex w-full items-center justify-between rounded-xl border border-white/30 bg-white/15 p-4 text-left text-sm transition hover:bg-white/30"
                  >
                    {label}
                    <ArrowUpRight size={17} />
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Appointments */}
          <section className="overflow-hidden rounded-2xl border border-pink-100 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-pink-100 p-6">
              <div>
                <h3 className="font-serif text-xl">
                  Recent Appointments
                </h3>
                <p className="mt-1 text-xs text-gray-400">
                  Today's salon schedule · Demo data
                </p>
              </div>

              <button
                onClick={() => setActive("Bookings")}
                className="text-xs font-semibold text-red-800 transition hover:text-pink-500"
              >
                View all <ArrowUpRight className="inline" size={14} />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead className="bg-pink-50 text-xs text-red-900">
                  <tr>
                    <th className="px-6 py-4 font-semibold">Customer</th>
                    <th className="px-6 py-4 font-semibold">Service</th>
                    <th className="px-6 py-4 font-semibold">Time</th>
                    <th className="px-6 py-4 font-semibold">Status</th>
                    <th className="px-6 py-4 font-semibold"></th>
                  </tr>
                </thead>

                <tbody>
                  {bookings.map((booking) => (
                    <tr
                      key={booking.name}
                      className="border-t border-pink-50 transition hover:bg-pink-50/50"
                    >
                      <td className="px-6 py-5 font-medium">
                        {booking.name}
                      </td>

                      <td className="px-6 py-5 text-gray-500">
                        {booking.service}
                      </td>

                      <td className="px-6 py-5 text-gray-500">
                        <Clock className="mr-2 inline text-red-800" size={14} />
                        {booking.time}
                      </td>

                      <td className="px-6 py-5">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium ${
                            booking.status === "Confirmed"
                              ? "bg-pink-100 text-red-900"
                              : "bg-rose-50 text-pink-700"
                          }`}
                        >
                          {booking.status}
                        </span>
                      </td>

                      <td className="px-6 py-5">
                        <button
                          aria-label={`More actions for ${booking.name}`}
                          className="text-red-800 hover:text-pink-500"
                        >
                          <MoreHorizontal size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Footer */}
          <footer className="flex flex-wrap justify-between gap-3 border-t border-pink-100 pt-6 text-xs text-gray-400">
            <span>© 2026 Chez Melove Unisex Salon</span>
            <span className="font-medium text-red-800">
              Admin Dashboard
            </span>
          </footer>

        </div>
      </main>
    </div>
  );
}
