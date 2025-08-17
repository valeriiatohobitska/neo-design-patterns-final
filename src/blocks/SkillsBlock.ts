/**
 * Блок відображення навичок резюме
 */

import { Skills } from "../models/ResumeModel";
import { IBlock } from "./BlockFactory";

export class SkillsBlock implements IBlock {
  constructor(private d: Skills) {}

  /**
   * Рендеринг блоку навичок
   */
  render(): HTMLElement {
    const sec = document.createElement("section");
    sec.className = "section skills";
    sec.innerHTML = "<h2>Skills</h2>";

    Object.entries(this.d).forEach(([category, skills]) => {
      if (Array.isArray(skills) && skills.length > 0) {
        const categoryDiv = document.createElement("div");

        categoryDiv.innerHTML = `
          <h3>${category.charAt(0).toUpperCase() + category.slice(1)}</h3>
        `;
        
        const skillsList = document.createElement("ul");
        skillsList.className = "skills-list";
        
        skills.forEach(skill => {
          const listItem = document.createElement("li");
          listItem.textContent = skill;
          skillsList.appendChild(listItem);
        });
        
        categoryDiv.appendChild(skillsList);
        sec.appendChild(categoryDiv);
      }
    });

    return sec;
  }
}
