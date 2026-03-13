<?php

namespace App\Http\Controllers;

use App\Models\BlogPost;
use App\Models\ContactSubmission;
use App\Models\Service;
use App\Models\Testimonial;
use Illuminate\Http\JsonResponse;

class DashboardController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json([
            'total_posts' => BlogPost::count(),
            'published_posts' => BlogPost::where('status', 'published')->count(),
            'total_services' => Service::count(),
            'total_testimonials' => Testimonial::count(),
            'unread_submissions' => ContactSubmission::where('is_read', false)->count(),
            'total_submissions' => ContactSubmission::count(),
            'recent_submissions' => ContactSubmission::orderBy('created_at', 'desc')
                ->limit(5)
                ->get(['id', 'full_name', 'subject', 'is_read', 'created_at']),
        ]);
    }
}
