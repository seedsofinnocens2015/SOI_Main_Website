'use client';

import { useEffect } from 'react';

async function callMcpTool(name, args, signal) {
  const response = await fetch('/api/mcp/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      jsonrpc: '2.0',
      id: `${name}-${Date.now()}`,
      method: 'tools/call',
      params: {
        name,
        arguments: args || {},
      },
    }),
    signal,
  });

  if (!response.ok) {
    return {
      isError: true,
      content: [{ type: 'text', text: `Request failed with status ${response.status}.` }],
    };
  }

  const payload = await response.json();
  if (payload?.error) {
    return {
      isError: true,
      content: [{ type: 'text', text: payload.error.message || 'Tool execution failed.' }],
    };
  }

  return payload?.result || { content: [{ type: 'text', text: '{}' }] };
}

const WEBMCP_TOOLS = [
  {
    name: 'search_centres',
    description: 'Search Seeds of Innocens IVF centres by city, state, or country.',
    inputSchema: {
      type: 'object',
      properties: {
        query: {
          type: 'string',
          description: 'Optional city, state, or country keyword (e.g. "Delhi", "Lucknow", "Kerala", "Oman").',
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

export default function WebMcpTools() {
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const contexts = [];
    if (navigator?.modelContext && typeof navigator.modelContext.registerTool === 'function') {
      contexts.push(navigator.modelContext);
    }
    if (
      document?.modelContext &&
      typeof document.modelContext.registerTool === 'function' &&
      document.modelContext !== navigator?.modelContext
    ) {
      contexts.push(document.modelContext);
    }

    if (contexts.length === 0) return undefined;

    const controller = new AbortController();
    const registered = [];

    for (const ctx of contexts) {
      for (const tool of WEBMCP_TOOLS) {
        try {
          const maybePromise = ctx.registerTool(
            {
              name: tool.name,
              description: tool.description,
              inputSchema: tool.inputSchema,
              annotations: { readOnlyHint: true },
              execute: (args, execSignal) =>
                callMcpTool(tool.name, args, execSignal || controller.signal),
            },
            { signal: controller.signal }
          );
          if (maybePromise && typeof maybePromise.catch === 'function') {
            maybePromise.catch(() => {});
          }
          registered.push({ ctx, name: tool.name });
        } catch {
          // Ignore unsupported options or duplicate registrations in strict-mode remounts
        }
      }
    }

    return () => {
      controller.abort();
      for (const { ctx, name } of registered) {
        if (typeof ctx.unregisterTool === 'function') {
          try {
            ctx.unregisterTool(name);
          } catch {
            // Ignore cleanup errors
          }
        }
      }
    };
  }, []);

  return null;
}
