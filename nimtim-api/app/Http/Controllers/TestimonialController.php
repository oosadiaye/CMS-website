<?php

namespace App\Http\Controllers;

use App\Models\Testimonial;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class TestimonialController extends Controller
{
    public function index(): JsonResponse
    {
        $testimonials = Testimonial::orderBy('created_at', 'desc')->get();

        return response()->json($testimonials);
    }

    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'role' => 'required|string|max:255',
            'company' => 'required|string|max:255',
            'quote' => 'required|string',
        ]);

        $testimonial = Testimonial::create($request->only(['name', 'role', 'company', 'quote']));

        return response()->json($testimonial, 201);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $testimonial = Testimonial::findOrFail($id);

        $request->validate([
            'name' => 'sometimes|string|max:255',
            'role' => 'sometimes|string|max:255',
            'company' => 'sometimes|string|max:255',
            'quote' => 'sometimes|string',
        ]);

        $testimonial->update($request->only(['name', 'role', 'company', 'quote']));

        return response()->json($testimonial);
    }

    public function destroy(int $id): JsonResponse
    {
        Testimonial::findOrFail($id)->delete();

        return response()->json(['message' => 'Testimonial deleted successfully.']);
    }
}
