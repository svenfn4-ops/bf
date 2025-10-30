import { AIModel } from './models';

export class AIService {
    private model: AIModel;

    constructor(model: AIModel) {
        this.model = model;
    }

    public async processInput(input: string): Promise<string> {
        // Hier wird die Eingabe verarbeitet und an das KI-Modell übergeben
        const processedInput = this.preprocessInput(input);
        const output = await this.model.generateResponse(processedInput);
        return output;
    }

    private preprocessInput(input: string): string {
        // Hier können Vorverarbeitungslogiken implementiert werden
        return input.trim();
    }
}