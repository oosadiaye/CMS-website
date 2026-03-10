<?php

namespace App\Http\Controllers;

use App\Models\Post;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class PostController extends Controller
{
    public function index(Request $request)
    {
        $posts = Post::orderBy('created_at', 'desc')->get();
        return response()->json(['data' => $posts]);
    }

    public function published()
    {
        $posts = Post::published()->orderBy('created_at', 'desc')->get();
        return response()->json(['data' => $posts]);
    }

    public function show(string $slug)
    {
        $post = Post::where('slug', $slug)->firstOrFail();
        return response()->json($post);
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'category' => 'required|string|max:100',
            'excerpt' => 'nullable|string|max:500',
            'status' => 'required|in:draft,published',
            'image' => 'nullable|image|max:2048',
            'image_url' => 'nullable|url|max:1000',
            'meta_title' => 'nullable|string|max:255',
            'meta_description' => 'nullable|string|max:500',
        ]);

        $data = $request->only(['title', 'content', 'category', 'excerpt', 'status', 'meta_title', 'meta_description']);
        $data['user_id'] = $request->user()->id;

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('posts', 'public');
            $data['image_url'] = asset('storage/' . $path);
        } elseif ($request->filled('image_url')) {
            $data['image_url'] = $request->input('image_url');
        }

        $post = Post::create($data);
        return response()->json($post, 201);
    }

    public function update(Request $request, int $id)
    {
        $post = Post::findOrFail($id);

        $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'category' => 'required|string|max:100',
            'excerpt' => 'nullable|string|max:500',
            'status' => 'required|in:draft,published',
            'image' => 'nullable|image|max:2048',
            'image_url' => 'nullable|url|max:1000',
            'meta_title' => 'nullable|string|max:255',
            'meta_description' => 'nullable|string|max:500',
        ]);

        $data = $request->only(['title', 'content', 'category', 'excerpt', 'status', 'meta_title', 'meta_description']);

        if ($request->hasFile('image')) {
            if ($post->image_url && str_contains($post->image_url, '/storage/posts/')) {
                $oldPath = str_replace(asset('storage/'), '', $post->image_url);
                Storage::disk('public')->delete($oldPath);
            }
            $path = $request->file('image')->store('posts', 'public');
            $data['image_url'] = asset('storage/' . $path);
        } elseif ($request->filled('image_url')) {
            $data['image_url'] = $request->input('image_url');
        }

        $post->update($data);
        return response()->json($post);
    }

    public function destroy(int $id)
    {
        $post = Post::findOrFail($id);

        if ($post->image_url && str_contains($post->image_url, '/storage/posts/')) {
            $oldPath = str_replace(asset('storage/'), '', $post->image_url);
            Storage::disk('public')->delete($oldPath);
        }

        $post->delete();
        return response()->noContent();
    }
}
