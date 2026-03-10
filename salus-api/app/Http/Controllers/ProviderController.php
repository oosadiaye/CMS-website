<?php

namespace App\Http\Controllers;

use App\Models\Provider;
use Illuminate\Http\Request;

class ProviderController extends Controller
{
    public function index()
    {
        $providers = Provider::orderBy('sort_order')->orderBy('name')->get();
        return response()->json(['data' => $providers]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name'       => 'required|string|max:255',
            'type'       => 'required|string|exists:provider_types,name',
            'specialty'  => 'required|string|max:255',
            'address'    => 'required|string|max:500',
            'state'      => 'required|string|max:100',
            'phone'      => 'required|string|max:30',
            'hours'      => 'required|string|max:100',
            'in_network' => 'nullable|boolean',
            'sort_order' => 'nullable|integer',
        ]);

        $data = $request->only(['name', 'type', 'specialty', 'address', 'state', 'phone', 'hours', 'in_network', 'sort_order']);
        $provider = Provider::create($data);
        return response()->json($provider, 201);
    }

    public function update(Request $request, int $id)
    {
        $provider = Provider::findOrFail($id);

        $request->validate([
            'name'       => 'required|string|max:255',
            'type'       => 'required|string|exists:provider_types,name',
            'specialty'  => 'required|string|max:255',
            'address'    => 'required|string|max:500',
            'state'      => 'required|string|max:100',
            'phone'      => 'required|string|max:30',
            'hours'      => 'required|string|max:100',
            'in_network' => 'nullable|boolean',
            'sort_order' => 'nullable|integer',
        ]);

        $data = $request->only(['name', 'type', 'specialty', 'address', 'state', 'phone', 'hours', 'in_network', 'sort_order']);
        $provider->update($data);
        return response()->json($provider);
    }

    public function destroy(int $id)
    {
        Provider::findOrFail($id)->delete();
        return response()->noContent();
    }

    public function import(Request $request)
    {
        $request->validate([
            'providers'              => 'required|array|min:1|max:500',
            'providers.*.name'       => 'required|string|max:255',
            'providers.*.type'       => 'required|string|exists:provider_types,name',
            'providers.*.specialty'  => 'required|string|max:255',
            'providers.*.address'    => 'required|string|max:500',
            'providers.*.state'      => 'required|string|max:100',
            'providers.*.phone'      => 'required|string|max:30',
            'providers.*.hours'      => 'required|string|max:100',
            'providers.*.in_network' => 'nullable',
            'providers.*.sort_order' => 'nullable|integer',
        ]);

        $imported = 0;
        $skipped = 0;
        $errors = [];

        foreach ($request->providers as $index => $row) {
            $exists = Provider::where('name', $row['name'])
                ->where('address', $row['address'])
                ->exists();

            if ($exists) {
                $skipped++;
                continue;
            }

            try {
                Provider::create([
                    'name'       => $row['name'],
                    'type'       => $row['type'],
                    'specialty'  => $row['specialty'],
                    'address'    => $row['address'],
                    'state'      => $row['state'],
                    'phone'      => $row['phone'],
                    'hours'      => $row['hours'],
                    'in_network' => filter_var($row['in_network'] ?? true, FILTER_VALIDATE_BOOLEAN),
                    'sort_order' => (int) ($row['sort_order'] ?? 0),
                ]);
                $imported++;
            } catch (\Exception $e) {
                $errors[] = [
                    'row'   => $index + 1,
                    'name'  => $row['name'] ?? 'Unknown',
                    'error' => $e->getMessage(),
                ];
            }
        }

        return response()->json([
            'imported' => $imported,
            'skipped'  => $skipped,
            'errors'   => $errors,
            'message'  => "{$imported} provider(s) imported, {$skipped} duplicate(s) skipped."
                . (count($errors) > 0 ? ' ' . count($errors) . ' row(s) had errors.' : ''),
        ]);
    }
}
