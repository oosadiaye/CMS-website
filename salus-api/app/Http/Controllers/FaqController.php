<?php

namespace App\Http\Controllers;

use App\Models\Faq;
use Illuminate\Http\Request;

class FaqController extends Controller
{
    public function index()
    {
        $faqs = Faq::orderBy('category')->orderBy('sort_order')->get();
        return response()->json(['data' => $faqs]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'question'   => 'required|string|max:500',
            'answer'     => 'required|string',
            'category'   => 'required|string|max:100',
            'sort_order' => 'nullable|integer',
        ]);

        $faq = Faq::create($request->only(['question', 'answer', 'category', 'sort_order']));
        return response()->json($faq, 201);
    }

    public function update(Request $request, int $id)
    {
        $faq = Faq::findOrFail($id);

        $request->validate([
            'question'   => 'required|string|max:500',
            'answer'     => 'required|string',
            'category'   => 'required|string|max:100',
            'sort_order' => 'nullable|integer',
        ]);

        $faq->update($request->only(['question', 'answer', 'category', 'sort_order']));
        return response()->json($faq);
    }

    public function destroy(int $id)
    {
        Faq::findOrFail($id)->delete();
        return response()->noContent();
    }
}
