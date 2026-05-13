import { http, HttpResponse } from "msw";
import type {
  AssetDetails,
  AssetNode,
  DashboardSummary,
  LoginResponse,
} from "@/types/api";

/**
 * MSW runs in a Service Worker: `localStorage` is unavailable there.
 * Mock users and sessions live in module memory (survives HMR, resets on full reload).
 * Real auth persistence for the UI uses Zustand persist + `dt_session` cookie (see lib/session-cookie).
 */
const users = new Map<string, string>([["demo", "demo"]]);
const sessions = new Map<string, string>();

function token(): string {
  return `mock_${crypto.randomUUID()}`;
}

const assetTree: AssetNode[] = [
  {
    id: "factory-1",
    name: "North Plant",
    type: "factory",
    status: "ok",
    children: [
      {
        id: "sys-cooling",
        name: "Cooling System",
        type: "system",
        status: "warning",
        children: [
          {
            id: "asset-pump-a",
            name: "Pump A",
            type: "asset",
            status: "alert",
          },
          {
            id: "asset-valve-b",
            name: "Valve B",
            type: "asset",
            status: "ok",
          },
        ],
      },
      {
        id: "sys-hvac",
        name: "HVAC",
        type: "system",
        status: "ok",
        children: [
          {
            id: "asset-fan-1",
            name: "Fan 01",
            type: "asset",
            status: "ok",
          },
        ],
      },
    ],
  },
];

const assetDetails: Record<string, AssetDetails> = {
  "factory-1": {
    id: "factory-1",
    name: "North Plant",
    tagId: "FAC-N-01",
    manufacturer: "—",
    description: "Aggregated site view",
  },
  "sys-cooling": {
    id: "sys-cooling",
    name: "Cooling System",
    tagId: "SYS-COOL-01",
    manufacturer: "ProcessCo",
  },
  "sys-hvac": {
    id: "sys-hvac",
    name: "HVAC",
    tagId: "SYS-HVAC-01",
    manufacturer: "AirTech",
  },
  "asset-pump-a": {
    id: "asset-pump-a",
    name: "Pump A",
    tagId: "P-101A",
    manufacturer: "Grundfos",
  },
  "asset-valve-b": {
    id: "asset-valve-b",
    name: "Valve B",
    tagId: "V-204B",
    manufacturer: "FlowServe",
  },
  "asset-fan-1": {
    id: "asset-fan-1",
    name: "Fan 01",
    tagId: "F-12",
    manufacturer: "ebm-papst",
  },
};

function findAsset(id: string): AssetDetails | undefined {
  return assetDetails[id];
}

function telemetryFor(assetId: string | null) {
  const t = Date.now() / 4000;
  if (!assetId || assetId === "factory-1") {
    return {
      assetId,
      scope: "factory" as const,
      readings: [
        {
          name: "Site power",
          unit: "MW",
          value: 12.4 + Math.sin(t) * 0.2,
        },
        {
          name: "Water in",
          unit: "m³/h",
          value: 880 + Math.cos(t) * 15,
        },
        {
          name: "Avg vibration",
          unit: "mm/s",
          value: 2.1 + Math.sin(t * 1.3) * 0.4,
          threshold: 4,
          breached: false,
        },
      ],
      alerts: [] as {
        id: string;
        message: string;
        severity: "warning" | "critical";
      }[],
    };
  }

  const temp = 58 + Math.sin(t) * 6;
  const vib = 5.2 + Math.cos(t * 2) * 2.5;
  const flow = 120 + Math.sin(t * 0.7) * 8;
  const alerts: { id: string; message: string; severity: "warning" | "critical" }[] =
    [];
  if (assetId === "asset-pump-a" && vib > 6.5) {
    alerts.push({
      id: "a1",
      message: "Vibration envelope exceeded",
      severity: "critical",
    });
  }

  return {
    assetId,
    scope: "asset" as const,
    readings: [
      {
        name: "Temperature",
        unit: "°C",
        value: temp,
        threshold: 75,
        breached: temp > 75,
      },
      {
        name: "Vibration",
        unit: "mm/s",
        value: vib,
        threshold: 6,
        breached: vib > 6,
      },
      {
        name: "Flow rate",
        unit: "L/min",
        value: flow,
        threshold: 200,
        breached: flow > 200,
      },
    ],
    alerts,
  };
}

function dashboardSummary(): DashboardSummary {
  const t = Date.now() / 5000;
  const productionTrend = Array.from({ length: 24 }, (_, i) =>
    Math.round(4200 + Math.sin(t + i * 0.25) * 180 + (i - 12) * 6),
  );
  return {
    headline: {
      oeePercent: 84,
      availabilityPercent: 91,
      performancePercent: 93,
      qualityPercent: 99.2,
      flowRateLmin: 2100,
      flowTrendUp: true,
      alertCount: 2,
    },
    productionTrend,
    downtime: [
      { cause: "Maintenance", hours: 2.4 },
      { cause: "Grid failure", hours: 1.1 },
      { cause: "Material shortage", hours: 0.6 },
      { cause: "Changeover", hours: 0.9 },
    ],
    maintenance: [
      {
        id: "m1",
        task: "RO membrane service",
        asset: "RO Unit 1",
        scheduled: "2026-05-15",
      },
      {
        id: "m2",
        task: "Pump bearing check",
        asset: "Pump Station",
        scheduled: "2026-05-16",
      },
      {
        id: "m3",
        task: "Tank inspection",
        asset: "Storage Tank",
        scheduled: "2026-05-18",
      },
      {
        id: "m4",
        task: "Sensor calibration",
        asset: "Filter Unit 1",
        scheduled: "2026-05-20",
      },
    ],
  };
}

export const handlers = [
  http.post("/api/auth/signup", async ({ request }) => {
    const body = (await request.json()) as {
      username?: string;
      password?: string;
    };
    const username = body.username?.trim();
    const password = body.password;
    if (!username || !password) {
      return HttpResponse.json({ error: "Missing fields" }, { status: 400 });
    }
    if (users.has(username)) {
      return HttpResponse.json({ error: "User already exists" }, { status: 409 });
    }
    users.set(username, password);
    return HttpResponse.json({ ok: true }, { status: 201 });
  }),

  http.post("/api/auth/login", async ({ request }) => {
    const body = (await request.json()) as {
      username?: string;
      password?: string;
    };
    const username = body.username?.trim();
    const password = body.password;
    if (!username || !password) {
      return HttpResponse.json({ error: "Missing fields" }, { status: 400 });
    }
    const stored = users.get(username);
    if (stored !== password) {
      return HttpResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }
    const tk = token();
    sessions.set(tk, username);
    const payload: LoginResponse = { token: tk, user: { username } };
    return HttpResponse.json(payload);
  }),

  http.post("/api/auth/logout", async ({ request }) => {
    const auth = request.headers.get("authorization");
    const tk = auth?.replace(/^Bearer\s+/i, "");
    if (tk) sessions.delete(tk);
    return HttpResponse.json({ ok: true });
  }),

  http.get("/api/assets/tree", () => {
    return HttpResponse.json({ tree: assetTree });
  }),

  http.get("/api/assets/:id", ({ params }) => {
    const id = params.id as string;
    const details = findAsset(id);
    if (!details) {
      return HttpResponse.json({ error: "Not found" }, { status: 404 });
    }
    return HttpResponse.json(details);
  }),

  http.get("/api/telemetry", ({ request }) => {
    const url = new URL(request.url);
    const assetId = url.searchParams.get("assetId");
    return HttpResponse.json(telemetryFor(assetId));
  }),

  http.get("/api/dashboard/summary", () => {
    return HttpResponse.json(dashboardSummary());
  }),
];
