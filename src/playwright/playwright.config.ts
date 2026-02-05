export const PLAYWRIGHT_CONFIG = {
  headless: false, // ปรับเป็น true เมื่อขึ้น Production
  viewport: { width: 1280, height: 720 },
  launchOptions: {
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  },
};
