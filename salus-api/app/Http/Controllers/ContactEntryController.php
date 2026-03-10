<?php

namespace App\Http\Controllers;

use App\Mail\ContactNotificationMail;
use App\Models\ContactEntry;
use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;

class ContactEntryController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'name'    => 'required|string|max:255',
            'email'   => 'required|email|max:255',
            'phone'   => 'nullable|string|max:30',
            'subject' => 'required|string|max:50',
            'message' => 'required|string|max:5000',
        ]);

        $entry = ContactEntry::create($request->only(['name', 'email', 'phone', 'subject', 'message']));

        // Send email notification if SMTP is configured
        try {
            $adminEmail = Setting::getValue('smtp_from_address');
            if ($adminEmail && Setting::getValue('smtp_host')) {
                Mail::to($adminEmail)->send(new ContactNotificationMail($entry));
            }
        } catch (\Exception $e) {
            // Silently fail — don't block contact form submission
        }

        return response()->json([
            'message' => 'Your message has been sent successfully.',
        ], 201);
    }

    public function index()
    {
        $entries = ContactEntry::orderBy('created_at', 'desc')->get();
        return response()->json(['data' => $entries]);
    }

    public function markAsRead(int $id)
    {
        $entry = ContactEntry::findOrFail($id);
        $entry->update(['is_read' => true]);
        return response()->json($entry);
    }

    public function destroy(int $id)
    {
        ContactEntry::findOrFail($id)->delete();
        return response()->noContent();
    }
}
