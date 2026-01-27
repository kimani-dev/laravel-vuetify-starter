<?php

use App\Http\Controllers\Authorization\RoleController;
use Illuminate\Support\Facades\Route;

Route::middleware('auth')->prefix('authorization')->group(function () {
    Route::resource('roles', RoleController::class);
    Route::put('update-role-permissions/{role}', [RoleController::class, 'updatePermissions'])
        ->name('roles.permissions.update');
});
