import { describe, expect, it } from "vitest";
import { Locales } from "../src/i18n";

describe("Locales", () => {
  it("translates with {name} placeholders", () => {
    const l = new Locales().define("en", { hello: "Hello {name}!" });
    expect(l.t("en", "hello", { name: "Ada" })).toBe("Hello Ada!");
    expect(l.t("en", "hello")).toBe("Hello {name}!");
  });

  it("falls back to the default locale, then to the key itself", () => {
    const l = new Locales("en").define("en", { hello: "Hello" });
    expect(l.t("tr", "hello")).toBe("Hello");
    expect(l.t("en", "missing")).toBe("missing");
  });

  it("uses the preferred locale, then Telegram's language, then its base, then the fallback", () => {
    const l = new Locales("en")
      .define("en", { menu: "Menu" })
      .define("tr", { menu: "Menü" })
      .define("pt", { menu: "Menu" });

    expect(l.detect("tr-TR", "tr")).toBe("tr");
    expect(l.detect("pt-BR")).toBe("pt");
    expect(l.detect("pt-BR", "tr")).toBe("tr");
    expect(l.detect(undefined)).toBe("en");
    expect(l.detect("de-DE")).toBe("en");
  });

  it("extend merges and replaces keys", () => {
    const l = new Locales().define("en", { a: "1", b: "2" }).extend("en", { b: "two", c: "3" });
    expect(l.keys("en")).toEqual(["a", "b", "c"]);
    expect(l.t("en", "b")).toBe("two");
  });

  it("lists locales and sorted keys", () => {
    const l = new Locales().define("tr", { z: "1", a: "2" }).define("en", { m: "3" });
    expect(l.list()).toEqual(["tr", "en"]);
    expect(l.keys("tr")).toEqual(["a", "z"]);
    expect(l.has("en")).toBe(true);
    expect(l.has("de")).toBe(false);
  });
});
