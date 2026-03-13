<?php

namespace App\Http\Controllers;

use App\Models\Service;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ServiceController extends Controller
{
    public function index(): JsonResponse
    {
        $services = Service::orderBy('sort_order')->orderBy('id')->get();

        return response()->json($services);
    }

    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'icon' => 'required|string',
            'features' => 'nullable|array',
            'image_url' => 'nullable|string',
        ]);

        $maxOrder = Service::max('sort_order') ?? 0;

        $service = Service::create([
            ...$request->only(['title', 'description', 'icon', 'features', 'image_url']),
            'sort_order' => $maxOrder + 1,
        ]);

        return response()->json($service, 201);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $service = Service::findOrFail($id);

        $request->validate([
            'title' => 'sometimes|string|max:255',
            'description' => 'sometimes|string',
            'icon' => 'sometimes|string',
            'features' => 'nullable|array',
            'image_url' => 'nullable|string',
            'sort_order' => 'sometimes|integer',
        ]);

        $service->update($request->only(['title', 'description', 'icon', 'features', 'image_url', 'sort_order']));

        return response()->json($service);
    }

    public function show(int $id): JsonResponse
    {
        return response()->json(Service::findOrFail($id));
    }

    public function destroy(int $id): JsonResponse
    {
        Service::findOrFail($id)->delete();

        return response()->json(['message' => 'Service deleted successfully.']);
    }

    public function reorder(Request $request): JsonResponse
    {
        $request->validate([
            'ids' => 'required|array',
            'ids.*' => 'required|exists:services,id',
        ]);

        foreach ($request->ids as $index => $id) {
            Service::where('id', $id)->update(['sort_order' => $index]);
        }

        return response()->json(['message' => 'Services reordered successfully.']);
    }
}
