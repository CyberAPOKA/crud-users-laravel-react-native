<?php

namespace App\Http\Services;

use App\Http\Resources\UserResource;
use App\Models\User;
use Illuminate\Pagination\LengthAwarePaginator;

class UserService
{
    /**
     * Get all users created by a specific user
     */
    public function getUsersByCreator(int $creatorId, int $perPage = 10): LengthAwarePaginator
    {
        return User::createdBy($creatorId)
            ->with('creator:id,name')
            ->orderBy('created_at', 'desc')
            ->paginate($perPage);
    }

    /**
     * Get all users
     */
    public function getAllUsers(int $perPage = 10): LengthAwarePaginator
    {
        return User::with('creator:id,name')
            ->orderBy('created_at', 'desc')
            ->paginate($perPage);
    }

    /**
     * Get single user with relationship
     */
    public function getUserById(int $userId): ?User
    {
        return User::with('creator:id,name')->find($userId);
    }

    /**
     * Create a new user
     */
    public function createUser(array $data): User
    {
        $user = User::create($data);
        return $user->load('creator:id,name');
    }

    /**
     * Update user
     */
    public function updateUser(User $user, array $data): User
    {
        $user->update($data);
        return $user->fresh('creator:id,name');
    }

    /**
     * Delete user
     */
    public function deleteUser(User $user): bool
    {
        return $user->delete();
    }

    /**
     * Format users using UserResource
     */
    public function formatUsers(LengthAwarePaginator $users)
    {
        return UserResource::collection($users->items());
    }
}
