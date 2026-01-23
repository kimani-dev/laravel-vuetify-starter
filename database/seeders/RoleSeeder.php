<?php

namespace Database\Seeders;

use App\Enums\RoleEnum;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class RoleSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $adminRole = Role::updateOrCreate([
            'name' => RoleEnum::Admin->value,
            'description' => 'Full access to all permissions',
        ], ['guard_name' => 'web']);
        $adminRole->givePermissionTo(Permission::all());

        $editorRole = Role::updateOrCreate([
            'name' => RoleEnum::User->value,
            'description' => 'Can publish, edit, and approve all posts',
        ], ['guard_name' => 'web']);
    }
}
