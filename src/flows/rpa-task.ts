import { chromium } from "playwright";
import { PLAYWRIGHT_CONFIG } from "../playwright/playwright.config";
import { Home } from "../pages/home.page";

export async function runRPA() {
  const browser = await chromium.launch(PLAYWRIGHT_CONFIG);
  const context = await browser.newContext();
  const page = await context.newPage();

  try {
    const Main = new Home(page);

    await Main.setupPage();

    await Main.Check();

    console.log("✅ งานเสร็จสิ้น!");
  } catch (error) {
    console.error("❌ เกิดข้อผิดพลาด:", error);
  } finally {
    await browser.close();
  }
}
