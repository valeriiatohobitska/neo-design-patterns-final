import { Education } from "../models/ResumeModel";
import { IBlock } from "./BlockFactory";

export class EducationBlock implements IBlock {
  constructor(private d: Education[]) {}

  render(): HTMLElement {
    const el = document.createElement("section");
    el.className = "section education";
    el.innerHTML = "<h2>Education</h2>";

    this.d.forEach(education => {
      const educationDiv = document.createElement("div");
      educationDiv.className = "education-item";

      educationDiv.innerHTML = `
        <h3>${education.degree}, ${education.field}</h3>
        <p><strong>${education.institution}</strong> • ${education.graduation}</p>
      `;

      el.appendChild(educationDiv);
    });

    return el;
  }
}
