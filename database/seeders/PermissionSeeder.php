<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;

class PermissionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        app()[\Spatie\Permission\PermissionRegistrar::class]->forgetCachedPermissions();

        $permissions = [
            // 1. User & Access Control
            ['name' => 'view users',           'group' => 'Users & Access'],
            ['name' => 'create users',         'group' => 'Users & Access'],
            ['name' => 'edit user roles',      'group' => 'Users & Access'],
            ['name' => 'suspend users',        'group' => 'Users & Access'],
            ['name' => 'delete users',         'group' => 'Users & Access'],
        ];

        // Create permissions
        foreach ($permissions as $permission) {
            Permission::firstOrCreate(['name' => $permission['name']], ['group' => $permission['group']]);
        }
    }
}
