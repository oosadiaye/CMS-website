<?php

namespace App\Http\Controllers;

use App\Models\Post;

class SitemapController extends Controller
{
    public function index()
    {
        $baseUrl = 'https://www.salustrustng.com';

        $staticPages = [
            ['loc' => '/',               'changefreq' => 'weekly',  'priority' => '1.0'],
            ['loc' => '/about',          'changefreq' => 'monthly', 'priority' => '0.8'],
            ['loc' => '/plans/individual','changefreq' => 'monthly', 'priority' => '0.9'],
            ['loc' => '/plans/student',  'changefreq' => 'monthly', 'priority' => '0.8'],
            ['loc' => '/plans/corporate','changefreq' => 'monthly', 'priority' => '0.9'],
            ['loc' => '/faqs',           'changefreq' => 'monthly', 'priority' => '0.7'],
            ['loc' => '/blog',           'changefreq' => 'weekly',  'priority' => '0.7'],
            ['loc' => '/contact',        'changefreq' => 'monthly', 'priority' => '0.7'],
            ['loc' => '/find-provider',  'changefreq' => 'weekly',  'priority' => '0.8'],
        ];

        $posts = Post::published()
            ->orderBy('updated_at', 'desc')
            ->get(['slug', 'updated_at']);

        $xml = '<?xml version="1.0" encoding="UTF-8"?>';
        $xml .= '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">';

        foreach ($staticPages as $page) {
            $xml .= '<url>';
            $xml .= '<loc>' . $baseUrl . $page['loc'] . '</loc>';
            $xml .= '<changefreq>' . $page['changefreq'] . '</changefreq>';
            $xml .= '<priority>' . $page['priority'] . '</priority>';
            $xml .= '</url>';
        }

        foreach ($posts as $post) {
            $xml .= '<url>';
            $xml .= '<loc>' . $baseUrl . '/blog/' . $post->slug . '</loc>';
            $xml .= '<lastmod>' . $post->updated_at->toW3cString() . '</lastmod>';
            $xml .= '<changefreq>monthly</changefreq>';
            $xml .= '<priority>0.6</priority>';
            $xml .= '</url>';
        }

        $xml .= '</urlset>';

        return response($xml, 200)->header('Content-Type', 'application/xml');
    }
}
