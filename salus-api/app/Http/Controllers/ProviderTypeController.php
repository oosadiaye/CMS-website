<?php

namespace App\Http\Controllers;

use App\Models\ProviderType;
use App\Models\Provider;
use Illuminate\Http\Request;

class ProviderTypeController extends Controller
{
    public function index()
    {
        $types = ProviderType::orderBy('name')->get();
        return response()->json(['data' => $types]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:100|unique:provider_types,name',
        ]);

        $type = ProviderType::create(['name' => $request->name]);
        return response()->json($type, 201);
    }

    public function update(Request $request, int $id)
    {
        $type = ProviderType::findOrFail($id);

        $request->validate([
            'name' => 'required|string|max:100|unique:provider_types,name,' . $id,
        ]);

        $oldName = $type->name;
        $type->update(['name' => $request->name]);

        if ($oldName !== $type->name) {
            Provider::where('type', $oldName)->update(['type' => $type->name]);
        }

        return response()->json($type);
    }

    public function destroy(int $id)
    {
        $type = ProviderType::findOrFail($id);

        $providerCount = Provider::where('type', $type->name)->count();
        if ($providerCount > 0) {
            return response()->json([
                'message' => "Cannot delete: {$providerCount} provider(s) use this type.",
            ], 422);
        }

        $type->delete();
        return response()->noContent();
    }
}
