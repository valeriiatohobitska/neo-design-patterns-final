import { ResumeImporter } from "../importer/ResumeImporter";

/**
 * Фасад: єдина точка входу.
 */
export class ResumePage {
  async init(jsonPath: string): Promise<void> {
    try {
      const rawData = await this.fetchData(jsonPath);
      
      const importer = new ResumeImporter(rawData);
      importer.import();
    } catch (error) {
      console.error('Помилка ініціалізації сторінки резюме:', error);
    }
  }

  private async fetchData(path: string): Promise<unknown> {
    try {
      const response = await fetch(path);
      if (!response.ok) {
        throw new Error(`Помилка завантаження даних: ${response.statusText}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Помилка завантаження JSON даних:', error);
      throw error;
    }
  }
}
