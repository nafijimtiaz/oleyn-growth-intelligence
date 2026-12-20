import { TopBar } from "../../components/layout/TopBar";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";

const stats = [
  { label: "Total Prospects", value: "—" },
  { label: "Qualified Prospects", value: "—" },
  { label: "High-Priority Opportunities", value: "—" },
  { label: "Outreach Drafts", value: "—" },
];

export function DashboardPage() {
  return (
    <div>
      <TopBar
        title="Dashboard"
        description="Overview of your prospecting activity"
      />

      <main className="p-8">
        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {stats.map((stat) => (
            <Card key={stat.label}>
              <CardContent className="pt-5">
                <p className="text-sm text-muted mb-1">{stat.label}</p>
                <p className="text-2xl font-semibold text-main-text">
                  {stat.value}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Placeholder sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted">
                Activity will appear here once you start researching companies.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Upcoming Follow-ups</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted">
                No follow-ups scheduled yet.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}