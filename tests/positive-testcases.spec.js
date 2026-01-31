const { test, expect } = require("@playwright/test");

const tests = [
  { id: "Pos_Fun_0001", input: "naan pakathil irrukira koviluku pogiren." },
  { id: "Pos_Fun_0002", input: "Enaku pasikuthu sapida ethavathu venum." },
  { id: "Pos_Fun_0003", input: "Avargal pootiyil vertri perranar." },
  { id: "Pos_Fun_0004", input: "Avargal oruvarukoruvar kadhaipathilaiya?" },
  { id: "Pos_Fun_0005", input: "Appa velai mudichitu veetukku porar." },
  {
    id: "Pos_Fun_0006",
    input: "Naan seithu mudichutu neram irrunthaa ungeluku solli thaaran.",
  },
  { id: "Pos_Fun_0007", input: "Nee vaarai endraal naanum varen." },
  { id: "Pos_Fun_0008", input: "Nee enga pora?" },
  {
    id: "Pos_Fun_0009",
    input:
      "Nee seekirama varala endral naanga indha velaaiya mudikka mudiyadhu.",
  },
  { id: "Pos_Fun_0010", input: "Vanakkam! neega nandraga irrukkerengala?" },
  {
    id: "Pos_Fun_0011",
    input: "Idhu sariyaa velai seidhaa endru oruka parungo?",
  },
  {
    id: "Pos_Fun_0012",
    input:
      "Naan netru romba kalaippaaga irrundhadhunaala seekirama thoongiden.",
  },
  {
    id: "Pos_Fun_0013",
    input: "Naan ipa velai mudinchu padam parka poyi kondu irukeren.",
  },
  {
    id: "Pos_Fun_0014",
    input: "Naanum thambiyum nalaikku kaalai appavoda santhaiku povom.",
  },
  { id: "Pos_Fun_0015", input: "Kathavai mooditu vaa" },
  {
    id: "Pos_Fun_0016",
    input: "Dei, indha velaiya seekirama mudichittu vaa",
  },
  { id: "Pos_Fun_0017", input: "Nee ippo enge irrukiraai?" },
  { id: "Pos_Fun_0018", input: "Munnaadi ponga naan vaaran." },
  { id: "Pos_Fun_0019", input: "Romba romba nallaa irruku." },
  {
    id: "Pos_Fun_0020",
    input: "Super daa! nee nallaa seithirukiraai",
  },
  {
    id: "Pos_Fun_0021",
    input: "Naanum thambiyum tholaikadchi parthu konderunthom.",
  },
  {
    id: "Pos_Fun_0022",
    input: "Naan avanudaiya veeduku sendra poodhu avan veliyoor poyerunthan.",
  },
  {
    id: "Pos_Fun_0023",
    input:
      "Aval thanathu kadena ullaipal annaithu paadathilum sithiyadainthal.",
  },
  {
    id: "Pos_Fun_0024",
    input:
      "Innaiku naan oru mukkiyamaana velaiyai nallaa mudichen. Adha paaththu ellaarum ennai paaratti pesinaanga. Adhu enakku romba sandhosham kuduthuchu.",
  },
];

test.describe("Positive Functional Tests - Thanglish to Tamil", () => {
  for (const tc of tests) {
    test(tc.id, async ({ page }) => {
      await page.goto("https://tamil.changathi.com/", {
        waitUntil: "domcontentloaded",
      });

      const textarea = page.locator("#transliterateTextarea");

      await textarea.fill("");
      await textarea.type(tc.input, { delay: 50 });
      await page.keyboard.press(" ");

      await page.waitForTimeout(400);

      const value = await textarea.inputValue();

      // ✅ POSITIVE ASSERTIONS
      expect(value).toMatch(/[\u0B80-\u0BFF]/); // Tamil Unicode exists
      expect(value).not.toBe(tc.input);        // Conversion happened
    });
  }
});
