<?php

namespace App\Mail;

use App\Models\ContactEntry;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class ContactNotificationMail extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(public ContactEntry $entry) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'New Contact Form Submission — ' . $this->entry->subject,
        );
    }

    public function build(): static
    {
        $e = $this->entry;

        return $this->html(
            '<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;padding:32px">' .
            '<h2 style="color:#1e40af;margin-bottom:24px">New Contact Form Submission</h2>' .
            '<table style="width:100%;border-collapse:collapse">' .
            '<tr><td style="padding:8px 12px;font-weight:bold;color:#334155;border-bottom:1px solid #e2e8f0;width:120px">Name</td>' .
            '<td style="padding:8px 12px;color:#475569;border-bottom:1px solid #e2e8f0">' . e($e->name) . '</td></tr>' .
            '<tr><td style="padding:8px 12px;font-weight:bold;color:#334155;border-bottom:1px solid #e2e8f0">Email</td>' .
            '<td style="padding:8px 12px;color:#475569;border-bottom:1px solid #e2e8f0"><a href="mailto:' . e($e->email) . '">' . e($e->email) . '</a></td></tr>' .
            ($e->phone ? '<tr><td style="padding:8px 12px;font-weight:bold;color:#334155;border-bottom:1px solid #e2e8f0">Phone</td>' .
            '<td style="padding:8px 12px;color:#475569;border-bottom:1px solid #e2e8f0">' . e($e->phone) . '</td></tr>' : '') .
            '<tr><td style="padding:8px 12px;font-weight:bold;color:#334155;border-bottom:1px solid #e2e8f0">Subject</td>' .
            '<td style="padding:8px 12px;color:#475569;border-bottom:1px solid #e2e8f0">' . e($e->subject) . '</td></tr>' .
            '<tr><td style="padding:8px 12px;font-weight:bold;color:#334155;vertical-align:top">Message</td>' .
            '<td style="padding:8px 12px;color:#475569">' . nl2br(e($e->message)) . '</td></tr>' .
            '</table>' .
            '<p style="color:#94a3b8;font-size:12px;margin-top:24px">Sent from the Salus Trust website contact form.</p>' .
            '</div>'
        );
    }
}
