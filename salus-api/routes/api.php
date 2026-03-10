<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\PostController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\ContactEntryController;
use App\Http\Controllers\TeamMemberController;
use App\Http\Controllers\ProviderController;
use App\Http\Controllers\ProviderTypeController;
use App\Http\Controllers\BrandController;
use App\Http\Controllers\PortfolioController;
use App\Http\Controllers\FaqController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\SettingController;
use Illuminate\Support\Facades\Route;

// Public routes
Route::post('/login', [AuthController::class, 'login']);
Route::post('/forgot-password', [AuthController::class, 'forgotPassword']);
Route::post('/reset-password', [AuthController::class, 'resetPassword']);
Route::get('/posts/published', [PostController::class, 'published']);
Route::get('/posts/{slug}', [PostController::class, 'show'])->where('slug', '[a-z0-9\-]+');
Route::get('/categories', [CategoryController::class, 'index']);
Route::post('/contact', [ContactEntryController::class, 'store']);
Route::get('/team-members', [TeamMemberController::class, 'index']);
Route::get('/providers', [ProviderController::class, 'index']);
Route::get('/provider-types', [ProviderTypeController::class, 'index']);
Route::get('/brands', [BrandController::class, 'index']);
Route::get('/portfolio', [PortfolioController::class, 'index']);
Route::get('/faqs', [FaqController::class, 'index']);

// Protected routes (require Sanctum token)
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', [AuthController::class, 'user']);
    Route::put('/user/profile', [AuthController::class, 'updateProfile']);
    Route::put('/user/password', [AuthController::class, 'updatePassword']);

    // Posts
    Route::get('/posts', [PostController::class, 'index']);
    Route::post('/posts', [PostController::class, 'store']);
    Route::put('/posts/{id}', [PostController::class, 'update']);
    Route::post('/posts/{id}', [PostController::class, 'update']);
    Route::delete('/posts/{id}', [PostController::class, 'destroy']);

    // Categories
    Route::post('/categories', [CategoryController::class, 'store']);
    Route::put('/categories/{id}', [CategoryController::class, 'update']);
    Route::delete('/categories/{id}', [CategoryController::class, 'destroy']);

    // Contact entries
    Route::get('/contact-entries', [ContactEntryController::class, 'index']);
    Route::patch('/contact-entries/{id}/read', [ContactEntryController::class, 'markAsRead']);
    Route::delete('/contact-entries/{id}', [ContactEntryController::class, 'destroy']);

    // Team members
    Route::post('/team-members', [TeamMemberController::class, 'store']);
    Route::put('/team-members/{id}', [TeamMemberController::class, 'update']);
    Route::post('/team-members/{id}', [TeamMemberController::class, 'update']);
    Route::delete('/team-members/{id}', [TeamMemberController::class, 'destroy']);

    // Providers
    Route::post('/providers/import', [ProviderController::class, 'import']);
    Route::post('/providers', [ProviderController::class, 'store']);
    Route::put('/providers/{id}', [ProviderController::class, 'update']);
    Route::post('/providers/{id}', [ProviderController::class, 'update']);
    Route::delete('/providers/{id}', [ProviderController::class, 'destroy']);

    // Provider Types
    Route::post('/provider-types', [ProviderTypeController::class, 'store']);
    Route::put('/provider-types/{id}', [ProviderTypeController::class, 'update']);
    Route::delete('/provider-types/{id}', [ProviderTypeController::class, 'destroy']);

    // Brands
    Route::post('/brands', [BrandController::class, 'store']);
    Route::put('/brands/{id}', [BrandController::class, 'update']);
    Route::post('/brands/{id}', [BrandController::class, 'update']);
    Route::delete('/brands/{id}', [BrandController::class, 'destroy']);

    // Portfolio
    Route::post('/portfolio', [PortfolioController::class, 'store']);
    Route::put('/portfolio/{id}', [PortfolioController::class, 'update']);
    Route::post('/portfolio/{id}', [PortfolioController::class, 'update']);
    Route::delete('/portfolio/{id}', [PortfolioController::class, 'destroy']);

    // FAQs
    Route::post('/faqs', [FaqController::class, 'store']);
    Route::put('/faqs/{id}', [FaqController::class, 'update']);
    Route::delete('/faqs/{id}', [FaqController::class, 'destroy']);

    // Users (super_admin check inside controller)
    Route::get('/users', [UserController::class, 'index']);
    Route::post('/users', [UserController::class, 'store']);
    Route::put('/users/{id}', [UserController::class, 'update']);
    Route::delete('/users/{id}', [UserController::class, 'destroy']);

    // Settings
    Route::get('/settings', [SettingController::class, 'index']);
    Route::put('/settings', [SettingController::class, 'update']);
    Route::post('/settings/test-email', [SettingController::class, 'testEmail']);

    // Dashboard stats
    Route::get('/dashboard/stats', function () {
        return response()->json([
            'posts_count'           => \App\Models\Post::count(),
            'published_posts_count' => \App\Models\Post::published()->count(),
            'categories_count'      => \App\Models\Category::count(),
            'contact_entries_count'  => \App\Models\ContactEntry::count(),
            'unread_entries_count'   => \App\Models\ContactEntry::where('is_read', false)->count(),
            'team_members_count'    => \App\Models\TeamMember::count(),
            'providers_count'       => \App\Models\Provider::count(),
            'provider_types_count'  => \App\Models\ProviderType::count(),
            'brands_count'          => \App\Models\Brand::count(),
            'portfolio_count'       => \App\Models\PortfolioItem::count(),
            'faqs_count'            => \App\Models\Faq::count(),
            'users_count'           => \App\Models\User::count(),
        ]);
    });
});
