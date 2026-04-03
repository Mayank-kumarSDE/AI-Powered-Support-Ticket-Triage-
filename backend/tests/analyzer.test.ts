import { TicketAnalyzer } from "../src/services/analyzer.service";

const analyzer = new TicketAnalyzer();

describe("Ticket Analyzer", () => {
  test("should classify technical issue", () => {
    const result = analyzer.analyze("App crashed with error");
    expect(result.category).toBe("Technical");
  });

  test("should detect urgency", () => {
    const result = analyzer.analyze("System is down urgent fix asap");
    expect(result.isUrgent).toBe(true);
  });

  test("should assign high priority", () => {
    const result = analyzer.analyze("Server is down urgent bug");
    expect(result.priority).toBe("P0");
  });

  test("confidence score should be valid", () => {
    const result = analyzer.analyze("payment failed refund needed");
    expect(result.confidence).toBeGreaterThan(0);
    expect(result.confidence).toBeLessThanOrEqual(1);
  });

  test("should extract matching keyword signals", () => {
    const result = analyzer.analyze("my payment invoice is broken");
    expect(result.signals).toContain("payment");
    expect(result.signals).toContain("invoice");
    expect(result.signals).toContain("broken");
  });

  test("SECURITY TWIST: should escalate tickets to P0 for Security", () => {
    const result = analyzer.analyze("my account suffered a hack yesterday");
    expect(result.category).toBe("Security");
    expect(result.isUrgent).toBe(true);
    expect(result.priority).toBe("P0");
    expect(result.signals).toContain("hack");
  });
});