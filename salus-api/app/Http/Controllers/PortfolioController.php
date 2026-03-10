<?php

namespace App\Http\Controllers;

use App\Models\PortfolioItem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class PortfolioController extends Controller
{
    public function index()
    {
        $items = PortfolioItem::orderBy('sort_order')->get();
        return response()->json(['data' => $items]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'title'       => 'required|string|max:255',
            'description' => 'required|string',
            'image'       => 'nullable|image|max:2048',
            'image_url'   => 'nullable|url|max:1000',
            'sort_order'  => 'nullable|integer',
        ]);

        $data = $request->only(['title', 'description', 'sort_order']);

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('portfolio', 'public');
            $data['image_url'] = asset('storage/' . $path);
        } elseif ($request->filled('image_url')) {
            $data['image_url'] = $request->input('image_url');
        }

        $item = PortfolioItem::create($data);
        return response()->json($item, 201);
    }

    public function update(Request $request, int $id)
    {
        $item = PortfolioItem::findOrFail($id);

        $request->validate([
            'title'       => 'required|string|max:255',
            'description' => 'required|string',
            'image'       => 'nullable|image|max:2048',
            'image_url'   => 'nullable|url|max:1000',
            'sort_order'  => 'nullable|integer',
        ]);

        $data = $request->only(['title', 'description', 'sort_order']);

        if ($request->hasFile('image')) {
            if ($item->image_url && str_contains($item->image_url, '/storage/portfolio/')) {
                $oldPath = str_replace(asset('storage/'), '', $item->image_url);
                Storage::disk('public')->delete($oldPath);
            }
            $path = $request->file('image')->store('portfolio', 'public');
            $data['image_url'] = asset('storage/' . $path);
        } elseif ($request->filled('image_url')) {
            $data['image_url'] = $request->input('image_url');
        }

        $item->update($data);
        return response()->json($item);
    }

    public function destroy(int $id)
    {
        $item = PortfolioItem::findOrFail($id);

        if ($item->image_url && str_contains($item->image_url, '/storage/portfolio/')) {
            $oldPath = str_replace(asset('storage/'), '', $item->image_url);
            Storage::disk('public')->delete($oldPath);
        }

        $item->delete();
        return response()->noContent();
    }
}
