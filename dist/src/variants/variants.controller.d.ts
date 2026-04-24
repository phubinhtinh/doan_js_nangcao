import { VariantsService } from './variants.service';
import { CreateVariantDto, UpdateVariantDto } from './dto/variant.dto';
export declare class VariantsController {
    private variantsService;
    constructor(variantsService: VariantsService);
    findByProduct(productId: number): Promise<{
        id: number;
        productId: number;
        size: string;
        color: string;
        stockQuantity: number;
        sku: string;
    }[]>;
    create(productId: number, dto: CreateVariantDto): Promise<{
        id: number;
        productId: number;
        size: string;
        color: string;
        stockQuantity: number;
        sku: string;
    }>;
    update(id: number, dto: UpdateVariantDto): Promise<{
        id: number;
        productId: number;
        size: string;
        color: string;
        stockQuantity: number;
        sku: string;
    }>;
    remove(id: number): Promise<{
        id: number;
        productId: number;
        size: string;
        color: string;
        stockQuantity: number;
        sku: string;
    }>;
}
