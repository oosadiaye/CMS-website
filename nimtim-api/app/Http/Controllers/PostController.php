<?php

namespace App\Http\Controllers;

use App\Models\BlogPost;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class PostController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = BlogPost::with(['category:id,name,slug', 'author:id,name']);

        // Public requests only see published posts
        if (!$request->user()) {
            $query->where('status', 'published');
        } else {
            // Admin can filter by status
            if ($request->has('status')) {
                $query->where('status', $request->status);
            }
        }

        if ($request->has('category')) {
            $query->whereHas('category', fn($q) => $q->where('slug', $request->category));
        }

        $posts = $query->orderBy('created_at', 'desc')->paginate($request->get('per_page', 12));

        return response()->json($posts);
    }

    public function show(string $slug): JsonResponse
    {
        $post = BlogPost::with(['category:id,name,slug', 'author:id,name'])
            ->where('slug', $slug)
            ->firstOrFail();

        return response()->json($post);
    }

    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'excerpt' => 'nullable|string|max:500',
            'body' => 'required|string',
            'cover_image' => 'nullable|string',
            'category_id' => 'nullable|exists:blog_categories,id',
            'tags' => 'nullable|array',
            'status' => 'required|in:draft,published',
        ]);

        $slug = Str::slug($request->title);
        $originalSlug = $slug;
        $count = 1;
        while (BlogPost::where('slug', $slug)->exists()) {
            $slug = $originalSlug . '-' . $count++;
        }

        $post = BlogPost::create([
            ...$request->only(['title', 'excerpt', 'body', 'cover_image', 'category_id', 'tags', 'status']),
            'slug' => $slug,
            'author_id' => $request->user()->id,
        ]);

        return response()->json($post->load(['category:id,name,slug', 'author:id,name']), 201);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $post = BlogPost::findOrFail($id);

        $request->validate([
            'title' => 'sometimes|string|max:255',
            'excerpt' => 'nullable|string|max:500',
            'body' => 'sometimes|string',
            'cover_image' => 'nullable|string',
            'category_id' => 'nullable|exists:blog_categories,id',
            'tags' => 'nullable|array',
            'status' => 'sometimes|in:draft,published',
        ]);

        $data = $request->only(['title', 'excerpt', 'body', 'cover_image', 'category_id', 'tags', 'status']);

        if ($request->has('title') && $request->title !== $post->title) {
            $slug = Str::slug($request->title);
            $originalSlug = $slug;
            $count = 1;
            while (BlogPost::where('slug', $slug)->where('id', '!=', $id)->exists()) {
                $slug = $originalSlug . '-' . $count++;
            }
            $data['slug'] = $slug;
        }

        $post->update($data);

        return response()->json($post->load(['category:id,name,slug', 'author:id,name']));
    }

    public function destroy(int $id): JsonResponse
    {
        BlogPost::findOrFail($id)->delete();

        return response()->json(['message' => 'Post deleted successfully.']);
    }

    public function toggle(int $id): JsonResponse
    {
        $post = BlogPost::findOrFail($id);
        $post->update([
            'status' => $post->status === 'published' ? 'draft' : 'published',
        ]);

        return response()->json($post);
    }
}
