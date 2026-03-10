<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Post;
use Illuminate\Http\Request;

class CategoryController extends Controller
{
    public function index()
    {
        $categories = Category::orderBy('name')->get();
        return response()->json(['data' => $categories]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:100|unique:categories,name',
        ]);

        $category = Category::create(['name' => $request->name]);
        return response()->json($category, 201);
    }

    public function update(Request $request, int $id)
    {
        $category = Category::findOrFail($id);

        $request->validate([
            'name' => 'required|string|max:100|unique:categories,name,' . $id,
        ]);

        $oldName = $category->name;
        $category->update(['name' => $request->name]);

        // Cascade rename to posts
        if ($oldName !== $category->name) {
            Post::where('category', $oldName)->update(['category' => $category->name]);
        }

        return response()->json($category);
    }

    public function destroy(int $id)
    {
        $category = Category::findOrFail($id);

        $postCount = Post::where('category', $category->name)->count();
        if ($postCount > 0) {
            return response()->json([
                'message' => "Cannot delete: {$postCount} post(s) use this category.",
            ], 422);
        }

        $category->delete();
        return response()->noContent();
    }
}
