"use client";

import { Card } from "@/components/ui/Card";

export default function AdminPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="mb-2 text-2xl font-bold text-slate-900 sm:text-3xl">Admin Dashboard</h1>
      <p className="mb-6 text-slate-600">Monitoring, problems, and quick actions.</p>

      <div className="space-y-4">
        <Card>
          <h2 className="text-lg font-semibold text-slate-900">Problems</h2>
          <p className="mt-2 text-sm text-slate-600">Recent issues: failed jobs, alerts, and important incidents will appear here.</p>
          <ul className="mt-3 list-disc pl-5 text-sm text-slate-700">
            <li>Monitoring: CPU spike on worker-2 (investigate)</li>
            <li>Authentication: 5 failed login bursts detected</li>
            <li>Data sync: recent import had missing rows</li>
          </ul>
        </Card>

        <Card>
          <h2 className="text-lg font-semibold text-slate-900">Monitoring</h2>
          <p className="mt-2 text-sm text-slate-600">Health checks, uptime, and important metrics.</p>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-md bg-slate-50 p-3 text-sm">Uptime: 99.98%</div>
            <div className="rounded-md bg-slate-50 p-3 text-sm">Avg response: 220ms</div>
            <div className="rounded-md bg-slate-50 p-3 text-sm">Open incidents: 3</div>
          </div>
        </Card>

        <Card>
          <h2 className="text-lg font-semibold text-slate-900">Quick actions</h2>
          <p className="mt-2 text-sm text-slate-600">Common admin tasks: restart service, clear cache, view logs.</p>
        </Card>
      </div>
    </div>
  );
}
