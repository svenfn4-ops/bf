import { AIModel } from './models';
import { AIService } from './service';

export class AIInterface {
    private model: AIModel;
    private service: AIService;

    constructor() {
        this.model = new AIModel();
        this.service = new AIService();
    }

    public async generateResponse(input: string): Promise<string> {
        const processedInput = this.service.processInput(input);
        const response = await this.service.getResponse(processedInput);
        return response;
    }

    public getModelDetails(): object {
        return this.model.getDetails();
    }
}