import type { FrameLocator, Locator, Page } from "playwright";

export class MainPage {
  protected page: Page;
  protected iframe: FrameLocator | null = null;
  protected spaView: Locator | null = null;

  constructor(page: Page) {
    this.page = page;

    this.spaView = page.locator("div.spa-view");
  }

  async OpenPage() {
    const baseUrl = process.env.HOF;

    if (!baseUrl) {
      const errorMsg = `[RPA] ไม่พบ URL ใน .env`;
      throw new Error(errorMsg);
    }

    try {
      console.log(`🚀 กำลังเปิดหน้าเว็บ: ${baseUrl}`);
      await this.page.goto(baseUrl, {
        waitUntil: "networkidle",
        timeout: 60000, // เพิ่ม timeout เป็น 60 วิ เผื่อเน็ตช้า
      });
    } catch (error) {
      throw error;
    }
  }

  async initSpaView(): Promise<Locator> {
    if (!this.iframe) throw new Error("ต้องมี IFrame ก่อนถึงจะหา SpaView ได้");

    try {
      const component =
        '//div[contains(@class,"spa-view") ' +
        'and contains(@class,"shown") ' +
        'and not(contains(@class,"no-user-select"))]//form';

      // 🔴 เพิ่ม .last() เพื่อเอา SpaView อันที่อยู่หน้าสุด (ตัวที่เพิ่งถูก Render ล่าสุด)
      const spaView = this.iframe.locator(component).last();

      // รอให้ปรากฏจริง
      await spaView.waitFor({ state: "visible", timeout: 10000 });

      return spaView;
    } catch (error) {
      throw error;
    }
  }

  async getIFrame(): Promise<FrameLocator> {
    try {
      // ใช้ Selector ที่คุณเคยใช้
      const frame = this.page.frameLocator("iframe.designer-client-frame");

      // รอให้ body ภายใน iframe ปรากฏ (ยืนยันว่าโหลดเสร็จจริง)
      await frame.locator("body").waitFor({ state: "visible", timeout: 15000 });

      return frame;
    } catch (error) {
      throw error;
    }
  }

  async setupPage() {
    // 1. ไปที่ nav
    await this.OpenPage();

    // 2. รอโหลด
    await this.page.waitForLoadState("networkidle");
    await this.page.waitForLoadState("domcontentloaded");

    // 3. เซ็ตค่า iframe ไว้ที่ property ของคลาส
    this.iframe = await this.getIFrame();
    this.spaView = await this.initSpaView();
  }
}
