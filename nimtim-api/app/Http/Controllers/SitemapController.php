<?php

namespace App\Http\Controllers;

use App\Models\Post;
use Illuminate\Http\JsonResponse;

class SitemapController extends Controller
{
    public function index(): JsonResponse
    {
        $posts = Post::where('status', 'published')
            ->select('slug', 'updated_at')
            ->orderByDesc('updated_at')
            ->get()
            ->map(fn ($post) => [
                'loc' => "https://nimtimlogistics.com/blog/{$post->slug}",
                'lastmod' => $post->updated_at->toIso8601String(),
            ]);

        return response()->json([
            'static' => [
                ['loc' => 'https://nimtimlogistics.com/', 'priority' => '1.0', 'changefreq' => 'weekly'],
                ['loc' => 'https://nimtimlogistics.com/about', 'priority' => '0.8', 'changefreq' => 'monthly'],
                ['loc' => 'https://nimtimlogistics.com/services', 'priority' => '0.9', 'changefreq' => 'monthly'],
                ['loc' => 'https://nimtimlogistics.com/blog', 'priority' => '0.7', 'changefreq' => 'weekly'],
                ['loc' => 'https://nimtimlogistics.com/tracking', 'priority' => '0.8', 'changefreq' => 'monthly'],
                ['loc' => 'https://nimtimlogistics.com/contact', 'priority' => '0.8', 'changefreq' => 'monthly'],
            ],
            'posts' => $posts,
        ]);
    }
}
