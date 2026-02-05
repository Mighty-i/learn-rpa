import { MainPage } from "./main.page";

export class Home extends MainPage {
  async Check() {
    if (!this.spaView) throw new Error("SpaView ยังไม่พร้อมใช้งาน");

    const Role = this.spaView.locator("h1");
    await Role.waitFor({ state: "visible", timeout: 5000 });

    const titleRole = (await Role.textContent())?.trim();
    console.log(titleRole);

    const companyname = this.spaView.locator("p.companyname");
    await companyname.waitFor({ state: "visible", timeout: 5000 });

    const titleCompanyname = (await companyname.textContent())?.trim();
    console.log(titleCompanyname);
  }
}
