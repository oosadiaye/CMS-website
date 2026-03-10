<?php

namespace App\Http\Controllers;

use App\Models\Setting;
use App\Mail\TestMail;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\Mail;

class SettingController extends Controller
{
    public function index()
    {
        $settings = Setting::pluck('value', 'key')->toArray();

        // Mask password — only indicate if one is set
        if (!empty($settings['smtp_password'])) {
            $settings['smtp_password'] = '********';
        }

        return response()->json($settings);
    }

    public function update(Request $request)
    {
        $request->validate([
            'settings'                  => 'required|array',
            'settings.smtp_host'        => 'nullable|string|max:255',
            'settings.smtp_port'        => 'nullable|integer|min:1|max:65535',
            'settings.smtp_username'    => 'nullable|string|max:255',
            'settings.smtp_password'    => 'nullable|string|max:255',
            'settings.smtp_encryption'  => 'nullable|string|in:tls,ssl,none',
            'settings.smtp_from_address' => 'nullable|email|max:255',
            'settings.smtp_from_name'   => 'nullable|string|max:255',
        ]);

        $allowed = [
            'smtp_host', 'smtp_port', 'smtp_username', 'smtp_password',
            'smtp_encryption', 'smtp_from_address', 'smtp_from_name',
        ];

        foreach ($request->input('settings') as $key => $value) {
            if (!in_array($key, $allowed)) {
                continue;
            }

            // Encrypt password before storing
            if ($key === 'smtp_password') {
                // Skip if masked value returned from frontend
                if ($value === '********') {
                    continue;
                }
                $value = $value ? Crypt::encryptString($value) : null;
            }

            // Store "none" encryption as null
            if ($key === 'smtp_encryption' && $value === 'none') {
                $value = null;
            }

            Setting::setValue($key, $value);
        }

        return response()->json(['message' => 'Settings saved successfully.']);
    }

    public function testEmail(Request $request)
    {
        $request->validate([
            'to' => 'required|email|max:255',
        ]);

        // Build SMTP config from DB settings
        $host = Setting::getValue('smtp_host');
        $port = Setting::getValue('smtp_port', 587);
        $username = Setting::getValue('smtp_username');
        $encryptedPassword = Setting::getValue('smtp_password');
        $encryption = Setting::getValue('smtp_encryption');
        $fromAddress = Setting::getValue('smtp_from_address', 'noreply@salustrustng.com');
        $fromName = Setting::getValue('smtp_from_name', 'Salus Trust');

        if (!$host || !$username || !$encryptedPassword) {
            return response()->json([
                'message' => 'SMTP settings are incomplete. Please configure host, username, and password first.',
            ], 422);
        }

        try {
            $password = Crypt::decryptString($encryptedPassword);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'SMTP password is corrupted. Please re-enter it.',
            ], 422);
        }

        // Configure mailer on-the-fly
        config([
            'mail.default' => 'smtp',
            'mail.mailers.smtp.host' => $host,
            'mail.mailers.smtp.port' => (int) $port,
            'mail.mailers.smtp.username' => $username,
            'mail.mailers.smtp.password' => $password,
            'mail.mailers.smtp.encryption' => $encryption,
            'mail.from.address' => $fromAddress,
            'mail.from.name' => $fromName,
        ]);

        // Purge the cached SMTP transport so new config takes effect
        Mail::purge('smtp');

        try {
            Mail::to($request->input('to'))->send(new TestMail());

            return response()->json([
                'message' => 'Test email sent successfully to ' . $request->input('to'),
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Failed to send test email: ' . $e->getMessage(),
            ], 422);
        }
    }
}
