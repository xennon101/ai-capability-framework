import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import { normalizeCaseIdentifier, normalizeDatasetIdentifier, trimIdentifier } from "../../identifier.js";
import { semanticKernelPluginName } from "../../providers/semantic-kernel/helpers.js";
import { toProviderToolName } from "../../providers/shared/name-mapper.js";

describe("identifier normalization", () => {
  it("preserves inner separators and handles empty or entirely trimmed values", () => {
    expect(trimIdentifier("---one--two---", "-")).toBe("one--two");
    expect(trimIdentifier("__one__two__", "_")).toBe("one__two");
    expect(trimIdentifier("__one_.two__..", "._", "end")).toBe("__one_.two");
    expect(trimIdentifier("", "_")).toBe("");
    expect(trimIdentifier("----", "-")).toBe("");
  });

  it("retains the case ID order of operations and dataset fallback prefixes", () => {
    expect(normalizeCaseIdentifier("__.._One___Two_..__")).toBe("_one_two_");
    expect(normalizeCaseIdentifier("A...B_ C...")).toBe("a.b_c");
    expect(normalizeDatasetIdentifier("42. One...Two / three_..")).toBe("eval_one...two_three");
    expect(normalizeDatasetIdentifier("...")).toBe("eval");
    expect(normalizeDatasetIdentifier("")).toBe("");
  });

  it("retains provider prefixes, internal separators and hashes at a truncation boundary", () => {
    expect(semanticKernelPluginName({ pluginName: "___" })).toBe("aicf");
    expect(semanticKernelPluginName({ pluginName: "__Sales__EU__" })).toBe("Sales__EU");
    const hash = createHash("sha256").update("_sales_list_records").digest("hex").slice(0, 8);
    expect(toProviderToolName("__sales.list_records__", {
      namePrefix: "_", provider: "openai", maxLength: 16
    })).toBe(`_sales_${hash}`);
  });

  it("handles long runs of separators at both edges and within identifiers", () => {
    const separators = "_".repeat(4096);
    const middle = `one${separators}two`;
    expect(semanticKernelPluginName({ pluginName: separators + middle + separators })).toBe(middle);
    expect(normalizeDatasetIdentifier("first" + ".".repeat(4096) + "last._")).toBe("first" + ".".repeat(4096) + "last");
  });
});
