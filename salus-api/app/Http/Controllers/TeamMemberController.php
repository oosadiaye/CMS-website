<?php

namespace App\Http\Controllers;

use App\Models\TeamMember;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class TeamMemberController extends Controller
{
    public function index()
    {
        $members = TeamMember::orderByRaw("FIELD(category, 'board', 'management')")
            ->orderBy('sort_order')
            ->get();
        return response()->json(['data' => $members]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name'       => 'required|string|max:255',
            'role'       => 'required|string|max:100',
            'category'   => 'required|in:board,management',
            'image'      => 'nullable|image|max:2048',
            'image_url'  => 'nullable|url|max:1000',
            'sort_order' => 'nullable|integer',
        ]);

        $data = $request->only(['name', 'role', 'category', 'sort_order']);

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('team', 'public');
            $data['image_url'] = asset('storage/' . $path);
        } elseif ($request->filled('image_url')) {
            $data['image_url'] = $request->input('image_url');
        }

        $member = TeamMember::create($data);
        return response()->json($member, 201);
    }

    public function update(Request $request, int $id)
    {
        $member = TeamMember::findOrFail($id);

        $request->validate([
            'name'       => 'required|string|max:255',
            'role'       => 'required|string|max:100',
            'category'   => 'required|in:board,management',
            'image'      => 'nullable|image|max:2048',
            'image_url'  => 'nullable|url|max:1000',
            'sort_order' => 'nullable|integer',
        ]);

        $data = $request->only(['name', 'role', 'category', 'sort_order']);

        if ($request->hasFile('image')) {
            if ($member->image_url && str_contains($member->image_url, '/storage/team/')) {
                $oldPath = str_replace(asset('storage/'), '', $member->image_url);
                Storage::disk('public')->delete($oldPath);
            }
            $path = $request->file('image')->store('team', 'public');
            $data['image_url'] = asset('storage/' . $path);
        } elseif ($request->filled('image_url')) {
            $data['image_url'] = $request->input('image_url');
        }

        $member->update($data);
        return response()->json($member);
    }

    public function destroy(int $id)
    {
        $member = TeamMember::findOrFail($id);

        if ($member->image_url && str_contains($member->image_url, '/storage/team/')) {
            $oldPath = str_replace(asset('storage/'), '', $member->image_url);
            Storage::disk('public')->delete($oldPath);
        }

        $member->delete();
        return response()->noContent();
    }
}
