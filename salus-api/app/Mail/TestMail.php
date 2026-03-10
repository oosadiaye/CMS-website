<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class TestMail extends Mailable
{
    use Queueable, SerializesModels;

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'Salus Trust — SMTP Test Email',
        );
    }

    public function content(): Content
    {
        return new Content(
            html: null,
        );
    }

    public function build(): static
    {
        return $this->html(
            '<div style="font-family:Arial,sans-serif;max-width:480px;margin:0 auto;padding:32px">' .
            '<h2 style="color:#1e40af">Salus Trust HMO</h2>' .
            '<p>This is a test email to confirm your SMTP settings are configured correctly.</p>' .
            '<p style="color:#64748b;font-size:13px;margin-top:24px">Sent from the Salus Trust Admin Dashboard.</p>' .
            '</div>'
        );
    }
}
