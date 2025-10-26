<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create the main admin user
        $mainUser = User::create([
            'name' => 'Steffen Admin',
            'email' => 'oficialsteffens@hotmail.com',
            'password' => Hash::make('123123123'),
            'email_verified_at' => now(),
            'role' => 'admin',
            'birth_date' => '1990-01-01',
            'observation' => 'Usuário principal do sistema',
            'created_by' => null,
        ]);

        echo "✓ Usuário principal criado: {$mainUser->email}\n";

        // Create 50 users with created_by pointing to the main user
        $usersWithCreator = User::factory()
            ->count(50)
            ->withCreator($mainUser->id)
            ->create();

        echo "✓ {$usersWithCreator->count()} usuários criados com created_by apontando para o usuário principal\n";

        // Create 20 users without created_by
        $usersWithoutCreator = User::factory()
            ->count(20)
            ->create([
                'created_by' => null,
            ]);

        echo "✓ {$usersWithoutCreator->count()} usuários criados sem created_by\n";

        echo "\nTotal: " . ($usersWithCreator->count() + $usersWithoutCreator->count() + 1) . " usuários no banco de dados\n";
    }
}
