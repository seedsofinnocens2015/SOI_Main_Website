import { NextResponse } from 'next/server';
import centresData from '@/app/data/centres-data.json';
import doctorsData from '@/app/data/doctors-data.json';
import { SERVICE_PATH_BY_KEY } from '@/app/utils/serviceRoutes.mjs';

const SITE_ORIGIN = 'https://www.seedsofinnocens.com';
const PROTOCOL_VERSION = '2025-06-18';
const SERVER_INFO = {
  name: 'seedsofinnocens-mcp',
  version: '1.0.0',
};

const CONTACT_INFO = {
  name: 'Seeds of Innocens IVF',
  phone: '+91-9810350512',
  email: 'info@seedsofinnocence.com',
  openingHours: 'Monday - Sunday, 9:00 AM - 7:00 PM IST',
  headquarters: {
    streetAddress: '3, opposite Aurobindo College, MMTC Colony, Malviya Nagar',
    addressLocality: 'New Delhi',
    addressRegion: 'Delhi',
    postalCode: '110017',
    addressCountry: 'IN',
  },
  links: {
    website: `${SITE_ORIGIN}/`,
    bookAppointment: `${SITE_ORIGIN}/contact/book-appointment/`,
    requestCallback: `${SITE_ORIGIN}/contact/call-back-form/`,
    centreLocator: `${SITE_ORIGIN}/contact/centre-locator/`,
    doctors: `${SITE_ORIGIN}/ivf-doctors/`,
    costGuide: `${SITE_ORIGIN}/cost/`,
    llmsTxt: `${SITE_ORIGIN}/llms.txt`,
  },
};

const MCP_TOOLS = [
  {
    name: 'search_centres',
    description: 'Search Seeds of Innocens IVF centres by city, state, or country.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Optional city, state, or country keyword (e.g. "Delhi", "Lucknow", "Kerala", "Oman"). Leave empty to list all centres.',
        },
      },
      additionalProperties: false,
    },
  },
  {
    name: 'list_fertility_treatments',
    description: 'List fertility treatments, genetic testing services, male infertility services, and surgeries with canonical URLs.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Optional keyword to filter treatments (e.g. "ivf", "pgt", "male", "egg", "hysteroscopy").',
        },
      },
      additionalProperties: false,
    },
  },
  {
    name: 'find_doctors',
    description: 'Search Seeds of Innocens fertility specialists by name, role, or location.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Optional doctor name, city, or specialty keyword.',
        },
      },
      additionalProperties: false,
    },
  },
  {
    name: 'get_contact_info',
    description: 'Get official phone, email, headquarters address, opening hours, and booking links for Seeds of Innocens IVF.',
    inputSchema: {
      type: 'object',
      properties: {},
      additionalProperties: false,
    },
  },
];

function formatTextResult(payload) {
  return {
    content: [
      {
        type: 'text',
        text: JSON.stringify(payload, null, 2),
      },
    ],
  };
}

function executeTool(name, args = {}) {
  const query = typeof args?.query === 'string' ? args.query.trim().toLowerCase() : '';

  if (name === 'get_contact_info') {
    return formatTextResult(CONTACT_INFO);
  }

  if (name === 'search_centres') {
    const allCentres = Array.isArray(centresData?.centres) ? centresData.centres : [];
    const matches = allCentres
      .filter((c) => {
        if (!query) return true;
        const haystack = [c.name, c.state, c.location, c.contactInfo?.address]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        return haystack.includes(query);
      })
      .slice(0, 30)
      .map((c) => ({
        name: c.name,
        state: c.state,
        phone: c.contactInfo?.phone || c.phone || CONTACT_INFO.phone,
        email: c.email || CONTACT_INFO.email,
        address: c.contactInfo?.address || c.location || '',
        timing: c.contactInfo?.timings || c.timing || CONTACT_INFO.openingHours,
        services: Array.isArray(c.services) ? c.services : [],
        directionsUrl: c.contactInfo?.direction || null,
      }));

    return formatTextResult({ total: matches.length, centres: matches });
  }

  if (name === 'list_fertility_treatments') {
    const entries = Object.entries(SERVICE_PATH_BY_KEY)
      .filter(([key, path]) => {
        if (!query) return true;
        return key.toLowerCase().includes(query) || path.toLowerCase().includes(query);
      })
      .map(([key, path]) => ({
        key,
        name: key
          .split('-')
          .map((w) => (w.length <= 3 && ['ivf', 'iui', 'icsi', 'prp', 'pgt', 'hla', 'cvs', 'mfm'].includes(w) ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1)))
          .join(' '),
        url: `${SITE_ORIGIN}${path.endsWith('/') ? path : `${path}/`}`,
      }));

    return formatTextResult({ total: entries.length, treatments: entries });
  }

  if (name === 'find_doctors') {
    const allDoctors = Array.isArray(doctorsData) ? doctorsData : [];
    const matches = allDoctors
      .filter((d) => {
        if (!query) return true;
        const haystack = [d.name, d.subtitle, d.location]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        return haystack.includes(query);
      })
      .map((d) => ({
        name: d.name,
        role: d.subtitle,
        experience: d.experience,
        location: d.location,
        profileUrl:
          d.slug === 'dr-gauri-agarwal'
            ? `${SITE_ORIGIN}/dr-gauri-agarwal/`
            : `${SITE_ORIGIN}/ivf-doctor/${d.slug}/`,
      }));

    return formatTextResult({ total: matches.length, doctors: matches });
  }

  return null;
}

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, Mcp-Session-Id',
};

export async function GET() {
  return NextResponse.json(
    {
      name: SERVER_INFO.name,
      version: SERVER_INFO.version,
      protocolVersion: PROTOCOL_VERSION,
      transport: 'streamable-http',
      serverCard: `${SITE_ORIGIN}/.well-known/mcp/server-card.json`,
      capabilities: { tools: { listChanged: false } },
      tools: MCP_TOOLS.map(({ name, description }) => ({ name, description })),
    },
    { status: 200, headers: CORS_HEADERS }
  );
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        jsonrpc: '2.0',
        id: null,
        error: { code: -32700, message: 'Parse error: invalid JSON payload.' },
      },
      { status: 400, headers: CORS_HEADERS }
    );
  }

  const { jsonrpc = '2.0', id = null, method, params = {} } = body || {};

  if (method === 'notifications/initialized') {
    return new NextResponse(null, { status: 202, headers: CORS_HEADERS });
  }

  if (method === 'ping') {
    return NextResponse.json({ jsonrpc, id, result: {} }, { headers: CORS_HEADERS });
  }

  if (method === 'initialize') {
    return NextResponse.json(
      {
        jsonrpc,
        id,
        result: {
          protocolVersion: PROTOCOL_VERSION,
          capabilities: { tools: { listChanged: false } },
          serverInfo: SERVER_INFO,
        },
      },
      { headers: CORS_HEADERS }
    );
  }

  if (method === 'tools/list') {
    return NextResponse.json(
      {
        jsonrpc,
        id,
        result: { tools: MCP_TOOLS },
      },
      { headers: CORS_HEADERS }
    );
  }

  if (method === 'tools/call') {
    const toolName = params?.name;
    const toolResult = executeTool(toolName, params?.arguments);
    if (!toolResult) {
      return NextResponse.json(
        {
          jsonrpc,
          id,
          error: { code: -32602, message: `Unknown tool: ${String(toolName || '')}` },
        },
        { status: 200, headers: CORS_HEADERS }
      );
    }
    return NextResponse.json({ jsonrpc, id, result: toolResult }, { headers: CORS_HEADERS });
  }

  return NextResponse.json(
    {
      jsonrpc,
      id,
      error: { code: -32601, message: `Method not found: ${String(method || '')}` },
    },
    { status: 200, headers: CORS_HEADERS }
  );
}
