<?php

namespace App\Providers;

use App\Models\Setting;
use Illuminate\Support\Facades\Crypt;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        //
    }

    public function boot(): void
    {
        Schema::defaultStringLength(191);
        $this->configureMailFromDatabase();
    }

    private function configureMailFromDatabase(): void
    {
        try {
            if (!Schema::hasTable('settings')) {
                return;
            }

            $smtp = Setting::whereIn('key', [
                'smtp_host', 'smtp_port', 'smtp_username', 'smtp_password',
                'smtp_encryption', 'smtp_from_address', 'smtp_from_name',
            ])->pluck('value', 'key');

            if ($smtp->get('smtp_host') && $smtp->get('smtp_username') && $smtp->get('smtp_password')) {
                $password = null;
                try {
                    $password = Crypt::decryptString($smtp->get('smtp_password'));
                } catch (\Exception $e) {
                    return;
                }

                config([
                    'mail.default' => 'smtp',
                    'mail.mailers.smtp.host' => $smtp->get('smtp_host'),
                    'mail.mailers.smtp.port' => (int) $smtp->get('smtp_port', 587),
                    'mail.mailers.smtp.username' => $smtp->get('smtp_username'),
                    'mail.mailers.smtp.password' => $password,
                    'mail.mailers.smtp.encryption' => $smtp->get('smtp_encryption'),
                    'mail.from.address' => $smtp->get('smtp_from_address', config('mail.from.address')),
                    'mail.from.name' => $smtp->get('smtp_from_name', config('mail.from.name')),
                ]);

                Mail::purge('smtp');
            }
        } catch (\Exception $e) {
            // Database not ready — skip
        }
    }
}
