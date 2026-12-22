import { Helmet } from 'react-helmet-async';

const ORG_ID = 'https://www.mintsglobal.ae/#organization';
const LOCAL_BIZ_ID = 'https://www.mintsglobal.ae/#localbusiness';

function isStandaloneOrgOrLocalBiz(obj: Record<string, unknown>): boolean {
  const types = Array.isArray(obj['@type']) ? obj['@type'] : [obj['@type']];
  const isMintsName = typeof obj.name === 'string' && /mints global/i.test(obj.name);
  return (
    isMintsName &&
    (types.includes('Organization') || types.includes('LocalBusiness')) &&
    !types.includes('WebPage') &&
    !types.includes('Service') &&
    !types.includes('AboutPage') &&
    !types.includes('ContactPage')
  );
}

/**
 * Recursively replace inline Mints Global Organization/LocalBusiness definitions
 * in page-level schemas with canonical @id references so Layout.tsx remains the
 * single authoritative entity definition.
 */
function normalizeSchemaRefs(node: unknown, isRootSitewide = false): unknown {
  if (isRootSitewide || node === null || typeof node !== 'object') return node;
  if (Array.isArray(node)) {
    return node
      .filter((item) => {
        if (!item || typeof item !== 'object' || Array.isArray(item)) return true;
        return !isStandaloneOrgOrLocalBiz(item as Record<string, unknown>);
      })
      .map((item) => normalizeSchemaRefs(item, false));
  }

  const obj = node as Record<string, unknown>;
  if (!obj['@context'] && isStandaloneOrgOrLocalBiz(obj)) {
    const types = Array.isArray(obj['@type']) ? obj['@type'] : [obj['@type']];
    return { '@id': types.includes('LocalBusiness') ? LOCAL_BIZ_ID : ORG_ID };
  }

  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) {
    out[k] = normalizeSchemaRefs(v, false);
  }
  return out;
}

export function JsonLd({ data }: { data: object }) {
  const rec = data as Record<string, unknown>;
  const graph = Array.isArray(rec['@graph']) ? rec['@graph'] : [];
  const isSitewide = graph.some(
    (n) => n && typeof n === 'object' && (n as Record<string, unknown>)['@id'] === ORG_ID
  );
  if (!isSitewide && isStandaloneOrgOrLocalBiz(rec)) {
    return null;
  }
  const normalized = isSitewide ? data : normalizeSchemaRefs(data, false);

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(normalized, null, 0)}
      </script>
    </Helmet>
  );
}
