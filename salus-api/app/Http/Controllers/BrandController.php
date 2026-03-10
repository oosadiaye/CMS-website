<?php

namespace App\Http\Controllers;

use App\Models\Brand;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class BrandController extends Controller
{
    public function index()
    {
        $brands = Brand::orderBy('sort_order')->orderBy('name')->get();
        return response()->json(['data' => $brands]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name'       => 'required|string|max:255',
            'logo'       => 'nullable|image|max:2048',
            'logo_url'   => 'nullable|url|max:1000',
            'sort_order' => 'nullable|integer',
        ]);

        $data = $request->only(['name', 'sort_order']);

        if ($request->hasFile('logo')) {
            $path = $request->file('logo')->store('brands', 'public');
            $data['logo_url'] = asset('storage/' . $path);
        } elseif ($request->filled('logo_url')) {
            $data['logo_url'] = $request->input('logo_url');
        }

        $brand = Brand::create($data);
        return response()->json($brand, 201);
    }

    public function update(Request $request, int $id)
    {
        $brand = Brand::findOrFail($id);

        $request->validate([
            'name'       => 'required|string|max:255',
            'logo'       => 'nullable|image|max:2048',
            'logo_url'   => 'nullable|url|max:1000',
            'sort_order' => 'nullable|integer',
        ]);

        $data = $request->only(['name', 'sort_order']);

        if ($request->hasFile('logo')) {
            if ($brand->logo_url && str_contains($brand->logo_url, '/storage/brands/')) {
                $oldPath = str_replace(asset('storage/'), '', $brand->logo_url);
                Storage::disk('public')->delete($oldPath);
            }
            $path = $request->file('logo')->store('brands', 'public');
            $data['logo_url'] = asset('storage/' . $path);
        } elseif ($request->filled('logo_url')) {
            $data['logo_url'] = $request->input('logo_url');
        }

        $brand->update($data);
        return response()->json($brand);
    }

    public function destroy(int $id)
    {
        $brand = Brand::findOrFail($id);

        if ($brand->logo_url && str_contains($brand->logo_url, '/storage/brands/')) {
            $oldPath = str_replace(asset('storage/'), '', $brand->logo_url);
            Storage::disk('public')->delete($oldPath);
        }

        $brand->delete();
        return response()->noContent();
    }
}
