<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Location;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;

class UserController extends Controller
{
    public function index()
    {
        $users = User::with('location')
            ->where('role', 'operator')
            ->orderBy('name')
            ->get();
        return response()->json($users);
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|unique:users,email',
            'password' => 'required|string|min:6',
            'location_id' => 'nullable|exists:locations,id',
        ]);

        $user = User::create([
            'name' => $data['name'],
            'email' => $data['email'],
            'password' => Hash::make($data['password']),
            'role' => 'operator',
            'location_id' => $data['location_id'] ?? null,
        ]);

        $user->load('location');
        return response()->json($user, 201);
    }

    public function show(User $user)
    {
        if ($user->role !== 'operator') {
            return response()->json(['message' => 'User not found'], 404);
        }
        $user->load('location');
        return response()->json($user);
    }

    public function update(Request $request, User $user)
    {
        if ($user->role !== 'operator') {
            return response()->json(['message' => 'User not found'], 404);
        }

        $data = $request->validate([
            'name' => 'sometimes|required|string|max:255',
            'email' => ['sometimes', 'required', 'email', Rule::unique('users')->ignore($user->id)],
            'password' => 'sometimes|nullable|string|min:6',
            'location_id' => 'nullable|exists:locations,id',
        ]);

        if (isset($data['password']) && $data['password']) {
            $data['password'] = Hash::make($data['password']);
        } else {
            unset($data['password']);
        }

        $user->update($data);
        $user->load('location');
        return response()->json($user);
    }

    public function destroy(User $user)
    {
        if ($user->role !== 'operator') {
            return response()->json(['message' => 'User not found'], 404);
        }

        // Check if user has any tickets or shifts
        if ($user->tickets()->count() > 0 || $user->shifts()->count() > 0) {
            return response()->json([
                'message' => 'Cannot delete operator with existing tickets or shifts'
            ], 422);
        }

        $user->delete();
        return response()->noContent();
    }
}

