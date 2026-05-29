import { taxonomy } from "../taxonomy-demo";

describe("Pluggable Taxonomy Bootstrapping Demo", () => {
  it("should initialize the taxonomy-system cleanly with decorated audit plugins", async () => {
    expect(taxonomy).toBeDefined();
    expect(taxonomy.services).toBeDefined();
    expect(taxonomy.diagnostics).toBeDefined();
    expect(taxonomy.diagnostics.loadedPlugins).toContain("AuditLogger");

    // Perform an orchestration execution check
    const response = await taxonomy.services.tagService.createTag("AI Engine");

    expect(response.success).toBe(true);
    if (response.success) {
      expect(response.data).toBeDefined();
      expect(response.data.name).toBe("AI Engine");
      expect(response.data.slug).toBe("ai-engine");
    }
  });
});
