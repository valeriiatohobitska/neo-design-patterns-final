/**
 * Патерн Composite (Компоновщик)
 *
 * Блок досвіду роботи, який містить дочірні блоки проєктів
 */

import { Experience } from "../models/ResumeModel";
import { IBlock } from "./BlockFactory";
import { ProjectBlock } from "./ProjectBlock";
import { HighlightDecorator } from "../decorators/HighlightDecorator";

export class ExperienceBlock implements IBlock {
  constructor(private d: Experience[]) {}

  /**
   * Рендеринг блоку досвіду роботи
   */
  render(): HTMLElement {
    const container = document.createElement("section");
    container.className = "section experience";
    container.innerHTML = "<h2>Experience</h2>";

    this.d.forEach(exp => {
      const experienceDiv = document.createElement("div");
      experienceDiv.className = "experience-item";
      
      experienceDiv.innerHTML = `
        <h3>${exp.position}</h3>
        <p><strong>${exp.company}</strong> • ${exp.start} – ${exp.end}</p>
      `;

      exp.projects.forEach(project => {
        const projectBlock = new ProjectBlock(project);
        
        const finalBlock = project.isRecent 
          ? new HighlightDecorator(projectBlock)
          : projectBlock;
          
        experienceDiv.appendChild(finalBlock.render());
      });

      container.appendChild(experienceDiv);
    });

    return container;
  }
}
