import { formatDuration } from "../formatDate";
import { formatDuration as formatSessionDuration } from "@/app/(app)/sessions/partials/format";

describe.each([
  ["utils/formatDate", formatDuration],
  ["sessions/partials/format", formatSessionDuration],
])("formatDuration (%s)", (_name, format) => {
  it("carries rounded seconds into the minutes", () => {
    expect(format(59.6)).toBe("1m 0s");
    expect(format(119.6)).toBe("2m 0s");
    expect(format(3599.6)).toBe("1h 0m");
  });

  it("does not show a tenth that rounds to a whole second", () => {
    expect(format(0.96)).toBe("1s");
    expect(format(0.94)).toBe("0.9s");
  });

  it("never shows 60 seconds", () => {
    for (let tenths = 0; tenths < 2 * 36000; tenths++) {
      expect(format(tenths / 10)).not.toMatch(/(^|\s)60s$|^1\.0s$/);
    }
  });

  it("keeps the labels away from the unit edges", () => {
    expect(format(0.5)).toBe("0.5s");
    expect(format(42.4)).toBe("42s");
    expect(format(125)).toBe("2m 5s");
    expect(format(7322)).toBe("2h 2m");
  });
});
