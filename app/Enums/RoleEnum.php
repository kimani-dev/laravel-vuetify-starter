<?php

namespace App\Enums;

enum RoleEnum: string
{
    case Admin = "admin";
    case User = "user";

    public function label(): string
    {
        return match ($this) {
            static::Admin => 'Admin',
            static::User => 'user',
        };
    }
}
