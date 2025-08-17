/**
 * Блок відображення заголовка резюме
 */

import { ResumeModel } from "../models/ResumeModel";
import { IBlock } from "./BlockFactory";

export class HeaderBlock implements IBlock {
  constructor(private d: ResumeModel["header"]) {}

  /**
   * Рендеринг блоку заголовка
   */
  render(): HTMLElement {
    const header = document.createElement("header");
    header.className = "section header";

    const contactsArray = [];
    if (this.d.contacts.email) contactsArray.push(this.d.contacts.email);
    if (this.d.contacts.phone) contactsArray.push(this.d.contacts.phone);
    if (this.d.contacts.location) contactsArray.push(this.d.contacts.location);
    
    const contactsString = contactsArray.join(' • ');

    header.innerHTML = `
      <h1>${this.d.fullName}</h1>
      <p><strong>${this.d.title}</strong></p>
      <p>${contactsString}</p>
    `;

    return header;
  }
}
