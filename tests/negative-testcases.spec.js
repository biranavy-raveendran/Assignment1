const { test, expect } = require("@playwright/test");

const testData = [
  {
    input: "Please konjam wait pannuga naan ippa vanthiruven",
    expected: "Please கொஞ்சம் wait பண்ணுங்க நான் இப்ப வந்திருவேன்",
  },
  {
    input: "Amma kadaiku poyi 2kg arisi vaanga sonnavaa",
    expected: "அம்மா கடைக்கு போய் 2kg அரிசி வாங்க சொன்னாவா",
  },
  {
    input: "Ungelluku 01/02/2026 andru internship interview nadaiperum",
    expected: "உங்களுக்க 01/02/2026 அன்று internship interview நடைபெறும்",
  },
  {
    input: "Naangalschoolpogirom",
    expected: "நாங்கள் school போகிறோம்",
  },
  {
    input: "Dei machan sema fun daa!",
    expected: "டேய் மச்சான் செம fun டா!",
  },
  {
    input: "Ippa enna pannuvo???!!!",
    expected: "இப்ப என்ன பண்ணுவோ?",
  },
  {
    input: "Enaku ipa thaan phone la OTP number vanthiruku",
    expected: "எனக்கு இப்ப தான் phone ல  OTP number வந்திருக்கு",
  },
  {
    input: "Zoom meeting mudinchathuku peragu whatsappla message pandren",
    expected: "Zoom meeting முடிஞ்சதுக்கு பிறகு whatsappல message பண்றேன்",
  },
  {
    input: "Naan pogala function ku",
    expected: "நான்  functionக்கு போகல",
  },
  {
    input: "aval ippo varuvaa irrundhaal",
    expected: "அவள் இப்பொழுது வருவதாக இருந்தாள்",
  },
];

test.describe("Negative Functional Tests – Robustness (Thanglish → Tamil)", () => {
  testData.forEach((data, index) => {
    test(`Neg_Fun_${String(index + 1).padStart(4, "0")}`, async ({ page }) => {
      await page.goto("https://tamil.changathi.com/", {
        waitUntil: "domcontentloaded",
      });

      const textarea = page.locator("#transliterateTextarea");

      await textarea.fill("");
      await textarea.type(data.input, { delay: 50 });
      await page.keyboard.press(" ");

      await page.waitForTimeout(400);

      const output = await textarea.inputValue();

      // ❌ NEGATIVE ASSERTION
      expect(output.trim()).not.toBe(data.expected);
    });
  });
});
