"use client";

import React, { useState, useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  Cell,
} from "recharts";
import {
  Users,
  Activity,
  Battery,
  AlertTriangle,
  ChevronDown,
} from "lucide-react";

// --- Мокові Дані ---
const initialMembers = [
  {
    id: 1,
    name: "Олександр (Lviv)",
    status: "Full Member",
    interest: "MO Leisure",
    baseEnergy: 3,
    role: "HR",
    hours: 5,
  },
  {
    id: 2,
    name: "Марія",
    status: "Baby-BESTie",
    interest: "Core Team PR",
    baseEnergy: 2,
    role: "PR",
    hours: 12,
  },
  {
    id: 3,
    name: "Іван",
    status: "Board",
    interest: "President",
    baseEnergy: 1,
    role: "Board",
    hours: 25,
  },
  {
    id: 4,
    name: "Олена",
    status: "Baby-BESTie",
    interest: "Logistics",
    baseEnergy: 3,
    role: "FR",
    hours: 8,
  },
  {
    id: 5,
    name: "Павло",
    status: "Full Member",
    interest: "HR Coordinator",
    baseEnergy: 2,
    role: "HR",
    hours: 10,
  },
  {
    id: 6,
    name: "Софія",
    status: "Baby-BESTie",
    interest: "Core Team FR",
    baseEnergy: 1,
    role: "FR",
    hours: 15,
  },
  {
    id: 7,
    name: "Андрій",
    status: "Full Member",
    interest: "MO Course",
    baseEnergy: 3,
    role: "Design",
    hours: 4,
  },
  {
    id: 8,
    name: "Катерина",
    status: "Board",
    interest: "Treasurer",
    baseEnergy: 2,
    role: "Board",
    hours: 20,
  },
];

export default function LBGHealthDashboard() {
  const [mentorSupport, setMentorSupport] = useState(3);
  const [operationalEvents, setOperationalEvents] = useState(3);
  const [filterRole, setFilterRole] = useState("All");

  // Динамічний перерахунок стану осередку
  const dashboardState = useMemo(() => {
    // Вплив навантаження та менторства на людей
    const updatedMembers = initialMembers.map((member) => {
      // Менторська підтримка додає енергію, операційка забирає у новачків
      let currentEnergy = member.baseEnergy + (mentorSupport - 3);

      if (member.status === "Baby-BESTie" && operationalEvents > 5) {
        currentEnergy -= 1.5;
      } else if (operationalEvents > 7) {
        currentEnergy -= 1;
      }

      // Нормалізація 1-3 (1: Red, 2: Yellow, 3: Green)
      currentEnergy = Math.max(1, Math.min(3, Math.round(currentEnergy)));

      let energyLabel = "🔴 Red";
      if (currentEnergy === 2) energyLabel = "🟡 Yellow";
      if (currentEnergy === 3) energyLabel = "🟢 Green";

      return { ...member, currentEnergy, energyLabel };
    });

    // Метрики
    const avgBurnout = Math.min(
      100,
      Math.max(0, operationalEvents * 10 - mentorSupport * 5 + 20),
    );
    const sustainability =
      updatedMembers.filter((m) => m.status === "Baby-BESTie").length /
      (updatedMembers.filter((m) => m.status === "Full Member").length || 1);
    const redCount = updatedMembers.filter((m) => m.currentEnergy === 1).length;

    // Дані для графіків
    const motivationTrend = [
      { month: "Січ", value: 80 },
      { month: "Лют", value: 75 },
      {
        month: "Бер",
        value: Math.max(20, 85 - operationalEvents * 5 + mentorSupport * 2),
      },
      {
        month: "Кві",
        value: Math.max(10, 90 - operationalEvents * 8 + mentorSupport * 4),
      },
    ];

    const energyDistribution = [
      {
        name: "🟢 Green",
        count: updatedMembers.filter((m) => m.currentEnergy === 3).length,
        fill: "#22c55e",
      },
      {
        name: "🟡 Yellow",
        count: updatedMembers.filter((m) => m.currentEnergy === 2).length,
        fill: "#eab308",
      },
      { name: "🔴 Red", count: redCount, fill: "#ef4444" },
    ];

    return {
      updatedMembers,
      avgBurnout,
      sustainability,
      redCount,
      motivationTrend,
      energyDistribution,
    };
  }, [mentorSupport, operationalEvents]);

  const filteredMembers = dashboardState.updatedMembers.filter(
    (m) => filterRole === "All" || m.status === filterRole,
  );

  return (
    <div className="min-h-screen bg-slate-50 p-6 font-sans text-slate-800">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              LBG Health & HR Dashboard
            </h1>
            <p className="text-slate-500 text-sm mt-1">
              Система трекінгу людського ресурсу та сталості осередку
            </p>
          </div>
          <div className="flex gap-4">
            <div className="text-right">
              <div className="text-sm text-slate-500">Індекс Вигорання</div>
              <div
                className={`text-xl font-bold ${dashboardState.avgBurnout > 70 ? "text-red-500" : "text-green-500"}`}
              >
                {dashboardState.avgBurnout}%
              </div>
            </div>
          </div>
        </div>

        {/* Controls (Симулятор) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <div className="space-y-2">
            <label className="flex justify-between text-sm font-medium text-slate-700">
              <span>Рівень менторської підтримки (1-5)</span>
              <span className="bg-blue-100 text-blue-700 px-2 rounded">
                {mentorSupport}
              </span>
            </label>
            <input
              type="range"
              min="1"
              max="5"
              value={mentorSupport}
              onChange={(e) => setMentorSupport(Number(e.target.value))}
              className="w-full accent-blue-600"
            />
            <p className="text-xs text-slate-400">
              Впливає на енергію та мотивацію людей
            </p>
          </div>

          <div className="space-y-2">
            <label className="flex justify-between text-sm font-medium text-slate-700">
              <span>Кількість операційних івентів/місяць</span>
              <span className="bg-orange-100 text-orange-700 px-2 rounded">
                {operationalEvents}
              </span>
            </label>
            <input
              type="range"
              min="1"
              max="10"
              value={operationalEvents}
              onChange={(e) => setOperationalEvents(Number(e.target.value))}
              className="w-full accent-orange-500"
            />
            <p className="text-xs text-slate-400">
              Високе навантаження провокує вигорання новачків
            </p>
          </div>
        </div>

        {/* Warnings */}
        {dashboardState.redCount > 2 && (
          <div className="flex items-center gap-3 bg-red-50 text-red-700 p-4 rounded-lg border border-red-200">
            <AlertTriangle className="w-5 h-5" />
            <div>
              <strong>Критичний сигнал:</strong> {dashboardState.redCount} людей
              в червоній зоні. Високий ризик втрати активістів!
            </div>
          </div>
        )}

        {/* Charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 h-80">
            <h3 className="text-sm font-semibold text-slate-700 mb-4 flex items-center gap-2">
              <Activity className="w-4 h-4" /> Тренди мотивації осередку
            </h3>
            <ResponsiveContainer width="100%" height="85%">
              <LineChart data={dashboardState.motivationTrend}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e2e8f0"
                />
                <XAxis
                  dataKey="month"
                  stroke="#64748b"
                  fontSize={12}
                  tickLine={false}
                />
                <YAxis
                  stroke="#64748b"
                  fontSize={12}
                  tickLine={false}
                  domain={[0, 100]}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: "8px",
                    border: "none",
                    boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 h-80">
            <h3 className="text-sm font-semibold text-slate-700 mb-4 flex items-center gap-2">
              <Battery className="w-4 h-4" /> Розподіл Енергії (Mentor Data)
            </h3>
            <ResponsiveContainer width="100%" height="85%">
              <BarChart
                data={dashboardState.energyDistribution}
                layout="vertical"
                margin={{ left: 20 }}
              >
                <XAxis type="number" hide />
                <YAxis
                  dataKey="name"
                  type="category"
                  stroke="#64748b"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  cursor={{ fill: "#f1f5f9" }}
                  contentStyle={{ borderRadius: "8px" }}
                />
                <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                  {dashboardState.energyDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* HR Matrix Table */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <h3 className="text-sm font-semibold text-slate-700 flex items-center gap-2">
              <Users className="w-4 h-4" /> HR Матриця & Амбіції
            </h3>
            <select
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
              className="text-sm border-slate-200 rounded-md p-2 bg-slate-50 outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">Всі учасники</option>
              <option value="Baby-BESTie">Baby-BESTies</option>
              <option value="Full Member">Full Members</option>
              <option value="Board">Правління (Board)</option>
            </select>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-600">
              <thead className="bg-slate-50 text-slate-500 font-medium">
                <tr>
                  <th className="p-4">Ім'я</th>
                  <th className="p-4">Статус</th>
                  <th className="p-4">Відділ</th>
                  <th className="p-4">Кар'єрна Амбіція</th>
                  <th className="p-4">Енергія (Ментор)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredMembers.map((member) => (
                  <tr
                    key={member.id}
                    className="hover:bg-slate-50 transition-colors"
                  >
                    <td className="p-4 font-medium text-slate-800">
                      {member.name}
                    </td>
                    <td className="p-4">
                      <span
                        className={`px-2 py-1 rounded-full text-xs ${
                          member.status === "Baby-BESTie"
                            ? "bg-purple-100 text-purple-700"
                            : member.status === "Board"
                              ? "bg-indigo-100 text-indigo-700"
                              : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {member.status}
                      </span>
                    </td>
                    <td className="p-4">{member.role}</td>
                    <td className="p-4 text-blue-600 font-medium">
                      {member.interest}
                    </td>
                    <td className="p-4">{member.energyLabel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
