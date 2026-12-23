"use client";

import { useCallback, useEffect, useState } from "react";
import { CalendarCheck, Download, LogIn, LogOut, Save } from "lucide-react";
import type { SessionUser } from "@/lib/auth";
import type { UserDTO } from "@/lib/types";

interface AttendanceLog {
  id?: number;
  user_id: number;
  date: string;
  status: string;
  check_in: string;
  check_out: string;
  extra_time: boolean;
  notes: string;
}

interface DayRow {
  date: string;
  dayNum: number;
  monthName: string;
  dayName: string;
  status: string;
  check_in: string;
  check_out: string;
  extra_time: boolean;
  notes: string;
}

export default function AttendanceView({
  currentUser,
  users,
  onNotify,
}: {
  currentUser: SessionUser;
  users: UserDTO[];
  onNotify: (msg: string) => void;
}) {
  const isAdmin =
    currentUser.role === "Admin" || currentUser.role === "SuperAdmin";
  const attendanceUsers = users.filter((user) => user.role !== "Client");

  const [month, setMonth] = useState(() => new Date().toISOString().slice(0, 7));
  const [selectedUserId, setSelectedUserId] = useState<number>(currentUser.id);
  const [rows, setRows] = useState<DayRow[]>([]);
  const [todayLog, setTodayLog] = useState<{
    status: string;
    check_in: string | null;
    check_out: string | null;
  } | null>(null);
  const [savingDate, setSavingDate] = useState<string | null>(null);

  const buildMonthRows = useCallback(
    (yearMonth: string, logs: AttendanceLog[]) => {
      const [yStr, mStr] = yearMonth.split("-");
      const year = Number(yStr);
      const monthIdx = Number(mStr) - 1;
      const daysInMonth = new Date(year, monthIdx + 1, 0).getDate();
      const monthName = new Date(year, monthIdx, 1).toLocaleString("en-US", {
        month: "long",
      });

      const logMap = new Map(logs.map((l) => [l.date, l]));
      const built: DayRow[] = [];

      for (let d = 1; d <= daysInMonth; d++) {
        const dd = String(d).padStart(2, "0");
        const dateStr = `${yearMonth}-${dd}`;
        const dateObj = new Date(year, monthIdx, d);
        const dayName = dateObj.toLocaleString("en-US", { weekday: "long" });
        const existing = logMap.get(dateStr);
        const isWeekend = dayName === "Sunday";

        built.push({
          date: dateStr,
          dayNum: d,
          monthName,
          dayName,
          status: existing?.status || (isWeekend ? "Weekend" : "Select"),
          check_in: existing?.check_in || "",
          check_out: existing?.check_out || "",
          extra_time: existing?.extra_time || false,
          notes: existing?.notes || "",
        });
      }
      return built;
    },
    []
  );

  const fetchAttendance = useCallback(async () => {
    const res = await fetch(
      `/api/attendance?month=${month}&userId=${selectedUserId}`
    );
    if (!res.ok) return;
    const data = await res.json();
    setTodayLog(data.todayLog || null);
    setRows(buildMonthRows(month, data.logs || []));
  }, [buildMonthRows, month, selectedUserId]);

  useEffect(() => {
    let active = true;
    const run = async () => {
      if (active) await fetchAttendance();
    };
    void run();
    return () => {
      active = false;
    };
  }, [fetchAttendance]);

  async function handleCheckInOut(action: "check_in" | "check_out") {
    const res = await fetch("/api/attendance", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action }),
    });
    if (res.ok) {
      onNotify(
        action === "check_in"
          ? "Checked in for today!"
          : "Checked out for today!"
      );
      fetchAttendance();
    }
  }

  async function handleSaveRow(row: DayRow) {
    setSavingDate(row.date);
    try {
      const res = await fetch("/api/attendance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: selectedUserId,
          date: row.date,
          status: row.status === "Select" ? "Present" : row.status,
          check_in: row.check_in || null,
          check_out: row.check_out || null,
          extra_time: row.extra_time,
          notes: row.notes || null,
        }),
      });
      if (res.ok) {
        onNotify(`Saved attendance for ${row.date}.`);
      }
    } finally {
      setSavingDate(null);
    }
  }

  function exportCsv() {
    const headers = [
      "Date",
      "Day",
      "Status",
      "Check In",
      "Check Out",
      "Extra Time",
      "Notes",
    ];
    const lines = rows.map((r) => [
      r.date,
      r.dayName,
      r.status,
      r.check_in,
      r.check_out,
      r.extra_time ? "Yes" : "No",
      `"${(r.notes || "").replace(/"/g, '""')}"`,
    ]);
    const csv = [headers.join(","), ...lines.map((l) => l.join(","))].join(
      "\n"
    );
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `attendance-${month}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const todayFormatted = new Date().toLocaleDateString("en-US", {
    timeZone: "Asia/Karachi",
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  function formatTime12h(hhmm: string | null | undefined) {
    if (!hhmm) return "—";
    const [hStr, mStr] = hhmm.split(":");
    const h = Number(hStr);
    if (Number.isNaN(h)) return hhmm;
    const ampm = h >= 12 ? "PM" : "AM";
    const h12 = h % 12 || 12;
    return `${String(h12).padStart(2, "0")}:${mStr} ${ampm}`;
  }

  const selectedUserName =
    users.find((u) => u.id === selectedUserId)?.name || currentUser.name;

  const monthHeading = new Date(`${month}-01T00:00:00`).toLocaleDateString(
    "en-US",
    { month: "long", year: "numeric" }
  );

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl border border-slate-200 px-5 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <CalendarCheck className="w-5 h-5 text-[#0263b7]" />
          <h2 className="text-lg font-bold text-slate-900">Mark Attendance</h2>
        </div>
        <span className="text-xs text-slate-500">
          <strong className="text-slate-800">{currentUser.name}</strong> •{" "}
          {currentUser.role}
        </span>
      </div>

      {/* Today Check-In / Check-Out Card */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-3">
        <div>
          <h3 className="text-base font-bold text-slate-900">
            Today: {todayFormatted}
          </h3>
          <p className="text-xs text-slate-500">
            Your attendance actions record only your own check-in and check-out.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="px-2.5 py-1 rounded bg-slate-100 text-slate-700 text-xs font-semibold">
            {todayLog ? todayLog.status : "Not marked"}
          </span>
          <span className="text-xs text-slate-600">
            Check in: <strong>{formatTime12h(todayLog?.check_in)}</strong>
          </span>
          <span className="text-xs text-slate-600">
            Check out: <strong>{formatTime12h(todayLog?.check_out)}</strong>
          </span>
          <button
            onClick={() => handleCheckInOut("check_in")}
            disabled={Boolean(todayLog?.check_in)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#0263b7] hover:bg-[#025197] disabled:opacity-50 text-white text-xs font-semibold cursor-pointer"
          >
            <LogIn className="w-3.5 h-3.5" />
            {todayLog?.check_in ? "Checked In" : "Check In"}
          </button>
          <button
            onClick={() => handleCheckInOut("check_out")}
            disabled={!todayLog?.check_in || Boolean(todayLog?.check_out)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-50 text-slate-700 text-xs font-semibold cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            {todayLog?.check_out ? "Checked Out" : "Check Out"}
          </button>
        </div>
      </div>

      {/* User & Month Selector */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3">
        {isAdmin && attendanceUsers.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {attendanceUsers.map((u) => (
              <button
                key={u.id}
                onClick={() => setSelectedUserId(u.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                  selectedUserId === u.id
                    ? "bg-[#0263b7] text-white border-[#0263b7]"
                    : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                }`}
              >
                {u.name}
              </button>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2.5">
          <input
            type="month"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className="px-3 py-1.5 border border-slate-300 rounded-lg text-xs"
          />
          <button
            onClick={() => setMonth(new Date().toISOString().slice(0, 7))}
            className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold cursor-pointer"
          >
            Current month
          </button>
          <button
            onClick={exportCsv}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 text-emerald-700 text-xs font-semibold cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </button>
        </div>
      </div>

      {/* Monthly Attendance Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200">
          <h3 className="text-sm font-bold text-slate-900">
            {selectedUserName} attendance — {monthHeading}
          </h3>
          <p className="text-xs text-slate-500">
            Select status, check-in/out times, and click Save on any row.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold">
                <th className="px-3 py-2.5">Month</th>
                <th className="px-3 py-2.5">Date</th>
                <th className="px-3 py-2.5">Day</th>
                <th className="px-3 py-2.5">Status</th>
                <th className="px-3 py-2.5">Check In</th>
                <th className="px-3 py-2.5">Check Out</th>
                <th className="px-3 py-2.5">Extra time</th>
                <th className="px-3 py-2.5">Issues / Notes</th>
                <th className="px-3 py-2.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((r, idx) => (
                <tr key={r.date} className="hover:bg-slate-50">
                  <td className="px-3 py-2 text-slate-600">{r.monthName}</td>
                  <td className="px-3 py-2 font-medium text-slate-800">
                    {r.dayNum}
                  </td>
                  <td className="px-3 py-2 text-slate-600">{r.dayName}</td>
                  <td className="px-3 py-2">
                    <select
                      disabled={!isAdmin}
                      value={r.status}
                      onChange={(e) => {
                        const val = e.target.value;
                        setRows((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, status: val } : item
                          )
                        );
                      }}
                      className="px-2 py-1 border border-slate-300 rounded text-xs bg-white disabled:bg-slate-100 disabled:text-slate-600"
                    >
                      <option value="Select">Select</option>
                      <option value="Present">Present</option>
                      <option value="Absent">Absent</option>
                      <option value="Late">Late</option>
                      <option value="Half Day">Half Day</option>
                      <option value="Leave">Leave</option>
                      <option value="Weekend">Weekend</option>
                    </select>
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="time"
                      disabled={!isAdmin}
                      value={r.check_in}
                      onChange={(e) => {
                        const val = e.target.value;
                        setRows((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, check_in: val } : item
                          )
                        );
                      }}
                      className="px-2 py-1 border border-slate-300 rounded text-xs disabled:bg-slate-100 disabled:text-slate-600"
                    />
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="time"
                      disabled={!isAdmin}
                      value={r.check_out}
                      onChange={(e) => {
                        const val = e.target.value;
                        setRows((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, check_out: val } : item
                          )
                        );
                      }}
                      className="px-2 py-1 border border-slate-300 rounded text-xs disabled:bg-slate-100 disabled:text-slate-600"
                    />
                  </td>
                  <td className="px-3 py-2">
                    <label className="inline-flex items-center gap-1 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={r.extra_time}
                        onChange={(e) => {
                          const checked = e.target.checked;
                          setRows((prev) =>
                            prev.map((item, i) =>
                              i === idx ? { ...item, extra_time: checked } : item
                            )
                          );
                        }}
                      />
                      <span>Yes</span>
                    </label>
                  </td>
                  <td className="px-3 py-2">
                    <input
                      type="text"
                      value={r.notes}
                      onChange={(e) => {
                        const val = e.target.value;
                        setRows((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, notes: val } : item
                          )
                        );
                      }}
                      placeholder="Notes..."
                      className="w-36 px-2 py-1 border border-slate-300 rounded text-xs"
                    />
                  </td>
                  <td className="px-3 py-2 text-right">
                    <button
                      onClick={() => handleSaveRow(r)}
                      disabled={savingDate === r.date}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#0263b7] hover:bg-[#025197] text-white font-semibold cursor-pointer disabled:opacity-50"
                    >
                      <Save className="w-3 h-3" />
                      {savingDate === r.date ? "..." : "Save"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
