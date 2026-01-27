export interface UserRole {
    id: number;
    name: string;
    guard_name: string;
    description?: string;
    created_at: string;
    updated_at: string;

    permissions?: UserPermission[];
}

export interface UserPermission {
    id: number;
    name: string;
    group: string;
    created_at: string;
    updated_at: string;
}
