<?php

namespace App\Http\Controllers;

use App\Models\ContactSubmission;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SubmissionController extends Controller
{
    public function index(): JsonResponse
    {
        $submissions = ContactSubmission::orderBy('created_at', 'desc')->paginate(20);

        return response()->json($submissions);
    }

    public function show(int $id): JsonResponse
    {
        $submission = ContactSubmission::findOrFail($id);

        return response()->json($submission);
    }

    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'full_name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'nullable|string|max:50',
            'subject' => 'required|string|max:255',
            'message' => 'required|string',
        ]);

        $submission = ContactSubmission::create($request->only([
            'full_name', 'email', 'phone', 'subject', 'message',
        ]));

        return response()->json(['message' => 'Your message has been sent successfully.'], 201);
    }

    public function toggleRead(int $id): JsonResponse
    {
        $submission = ContactSubmission::findOrFail($id);
        $submission->update(['is_read' => !$submission->is_read]);

        return response()->json($submission);
    }

    public function destroy(int $id): JsonResponse
    {
        ContactSubmission::findOrFail($id)->delete();

        return response()->json(['message' => 'Submission deleted successfully.']);
    }
}
