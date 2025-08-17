import { AbstractImporter } from "./AbstractImporter";
import { ResumeModel } from "../models/ResumeModel";
import { BlockFactory } from "../blocks/BlockFactory";

export class ResumeImporter extends AbstractImporter<ResumeModel> {
  protected validate(): void {
    if (!this.raw || typeof this.raw !== "object") {
      throw new Error("Неправильні дані резюме: не є об'єктом");
    }

    const data = this.raw as any;

    if (!data.header || !data.header.fullName || !data.header.title) {
      throw new Error("Неправильні дані резюме: відсутня інформація в заголовку");
    }

    if (!data.summary || !data.summary.text) {
      throw new Error("Неправильні дані резюме: відсутній короткий опис");
    }

    if (!Array.isArray(data.experience)) {
      throw new Error("Неправильні дані резюме: досвід роботи має бути масивом");
    }

    if (!Array.isArray(data.education)) {
      throw new Error("Неправильні дані резюме: освіта має бути масивом");
    }

    if (!data.skills) {
      throw new Error("Неправильні дані резюме: відсутні навички");
    }
  }

  protected map(): ResumeModel {
    return this.raw as ResumeModel;
  }

  protected render(model: ResumeModel): void {
    const root = document.getElementById("resume-content")!;
    root.innerHTML = "";

    const factory = new BlockFactory();

    const headerBlock = factory.createBlock("header", model);
    root.appendChild(headerBlock.render());

    const summaryBlock = factory.createBlock("summary", model);
    root.appendChild(summaryBlock.render());

    const experienceBlock = factory.createBlock("experience", model);
    root.appendChild(experienceBlock.render());

    const educationBlock = factory.createBlock("education", model);
    root.appendChild(educationBlock.render());

    const skillsBlock = factory.createBlock("skills", model);
    root.appendChild(skillsBlock.render());
  }
}
