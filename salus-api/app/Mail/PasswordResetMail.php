<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class PasswordResetMail extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(public string $resetUrl, public string $userName) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'Reset Your Password — Salus Trust Admin',
        );
    }

    public function build(): static
    {
        return $this->html(
            '<div style="font-family:Arial,sans-serif;max-width:480px;margin:0 auto;padding:32px">' .
            '<h2 style="color:#1e40af;margin-bottom:16px">Password Reset Request</h2>' .
            '<p style="color:#475569">Hello ' . e($this->userName) . ',</p>' .
            '<p style="color:#475569">We received a request to reset your admin password. Click the button below to set a new password:</p>' .
            '<div style="text-align:center;margin:28px 0">' .
            '<a href="' . e($this->resetUrl) . '" style="background:#1e40af;color:#fff;padding:12px 32px;border-radius:8px;text-decoration:none;font-weight:600;font-size:14px;display:inline-block">Reset Password</a>' .
            '</div>' .
            '<p style="color:#64748b;font-size:13px">This link will expire in 60 minutes. If you did not request a password reset, please ignore this email.</p>' .
            '<hr style="border:none;border-top:1px solid #e2e8f0;margin:24px 0">' .
            '<p style="color:#94a3b8;font-size:12px">Salus Trust HMO — Admin Dashboard</p>' .
            '</div>'
        );
    }
}
