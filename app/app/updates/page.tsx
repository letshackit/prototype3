import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp } from "lucide-react";
import { formatDate } from "@/lib/utils";

export default async function UpdatesPage() {
  const session = await auth();
  if (!session) redirect("/auth/login");

  const userId = (session.user as any).id;

  const workspace = await prisma.workspace.findFirst({
    where: {
      OR: [
        { ownerRelation: { userId } },
        { members: { some: { userId } } },
      ],
    },
    include: {
      entities: true,
    },
  });

  if (!workspace) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold">Regulatory Updates</h1>
        <Card>
          <CardContent className="pt-6">
            <p className="text-gray-600">No workspace found.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const updates = await prisma.regUpdate.findMany({
    orderBy: { publishedAt: "desc" },
    take: 20,
  });

  const updatesByCountry = {
    INDIA: updates.filter((u) => u.country === "INDIA"),
    UAE: updates.filter((u) => u.country === "UAE"),
    KSA: updates.filter((u) => u.country === "KSA"),
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <TrendingUp className="h-8 w-8" />
          Regulatory Updates
        </h1>
        <p className="text-gray-600 mt-1">Stay informed about regulatory changes</p>
      </div>

      {Object.entries(updatesByCountry).map(([country, countryUpdates]) => (
        countryUpdates.length > 0 && (
          <Card key={country}>
            <CardHeader>
              <CardTitle>{country} Updates ({countryUpdates.length})</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {countryUpdates.map((update) => {
                  const impact = workspace.entities[0] ? prisma.updateImpact.findFirst({
                    where: {
                      updateId: update.id,
                      entityId: workspace.entities[0].id,
                    },
                  }) : null;

                  return (
                    <div key={update.id} className="p-4 border rounded-lg">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold">{update.title}</h3>
                          <p className="text-sm text-gray-600 mt-1">{update.summaryPlain}</p>
                          <div className="flex gap-4 mt-2 text-xs text-gray-500">
                            <span>Published: {formatDate(update.publishedAt)}</span>
                            <span>Effective: {formatDate(update.effectiveDateDemo)}</span>
                          </div>
                        </div>
                        {impact && (
                          <span className={`text-xs px-2 py-1 rounded ${
                            impact.affects === "YES" ? "bg-green-100 text-green-700" :
                            impact.affects === "MAYBE" ? "bg-yellow-100 text-yellow-700" :
                            "bg-gray-100 text-gray-700"
                          }`}>
                            {impact.affects}
                          </span>
                        )}
                      </div>
                      {update.sourceUrlDemo && (
                        <a
                          href={update.sourceUrlDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-blue-600 hover:underline mt-2 inline-block"
                        >
                          View Source
                        </a>
                      )}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        )
      ))}

      {updates.length === 0 && (
        <Card>
          <CardContent className="pt-6">
            <p className="text-gray-500 text-center">No regulatory updates available.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
