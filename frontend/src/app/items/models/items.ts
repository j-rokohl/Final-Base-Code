export interface Item {
    _id: string;
    name: string;
    description?: string;
    category: string;
    price: number;
    photo?: string;
}

export interface ItemsApiResponse {
    status: string;
    results: number;
    requestedAt: string;
    data:{
        items: Item[];
    }
}

export interface ItemInput {
    name: string;
    description?: string;
    category: string;
    price: number;
    photo?: string;
}

export interface ItemApiResponse {
    status: string;
    data:{
        item: Item;
    }
}