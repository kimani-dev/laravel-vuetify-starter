import { InertiaLinkProps } from "@inertiajs/vue3";

export interface Auth {
    user: User;
}

export interface BreadcrumbItem {
    title: string;
    href: string;
}

export interface NavItem {
    title: string;
    href: NonNullable<InertiaLinkProps["href"]>;
    icon?: string;
    isActive?: boolean;
}

export type AppPageProps<
    T extends Record<string, unknown> = Record<string, unknown>,
> = T & {
    name: string;
    quote: { message: string; author: string };
    auth: Auth;
    sidebarOpen: boolean;
    filterOptions?: Record<string, { text: string; value: string }[]>;
};

export interface User {
    id: number;
    name: string;
    email: string;
    roleName: string;
    avatar?: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
}

export type BreadcrumbItemType = BreadcrumbItem;

export interface ResponseData<T> {
    data: T;
}
export interface PaginatedResponse<T> extends ResponseData<T> {
    meta: {
        current_page: number;
        from: number;
        last_page: number;
        path: string;
        per_page: number;
        to: number;
        total: number;
    };
}

export interface TableHeader {
    title: string;
    value: string;
    sortable?: boolean;
    width?: string;
    cellClassName?: string;
}
export interface ServerTableProps {
    data: PaginatedResponse<any[]>;
    headers: TableHeader[];
    containerClass?: string;
    tableClass?: string;
}
