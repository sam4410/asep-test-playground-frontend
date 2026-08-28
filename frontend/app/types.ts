export interface User {
    id: number;
    clerk_user_id: string;
}

export interface ApiResponse<T> {
    data: T;
    message?: string;
    error?: string;
}

// Additional shared interfaces can be defined here as needed
// For example, you might want to define interfaces for invoices, etc.
// interface Invoice { ... }
// interface InvoiceResponse { ... }
