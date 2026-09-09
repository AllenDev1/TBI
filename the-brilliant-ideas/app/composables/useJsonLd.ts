/**
 * Emit one <script type="application/ld+json"> per schema into <head>.
 * Schemas are plain objects; serialisation happens here so callers never
 * touch strings.
 */
export function useJsonLd(...schemas: Record<string, unknown>[]) {
  useHead({
    script: schemas.map((schema) => ({
      type: 'application/ld+json',
      innerHTML: JSON.stringify(schema),
    })),
  });
}
