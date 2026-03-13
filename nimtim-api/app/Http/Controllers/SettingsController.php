<?php

namespace App\Http\Controllers;

use App\Models\SiteSetting;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SettingsController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(SiteSetting::getAllSettings());
    }

    public function update(Request $request): JsonResponse
    {
        $data = $request->all();

        foreach ($data as $key => $value) {
            SiteSetting::setValue($key, is_array($value) ? json_encode($value) : (string) $value);
        }

        return response()->json(['message' => 'Settings updated successfully.']);
    }
}
