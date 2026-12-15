import { NextResponse } from "next/server";

export async function POST(request: Request) {
    try {
        const { email } = await request.json();

        if (
            !email ||
            typeof email != "string" ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        ) {
            return NextResponse.json(
                { error: "Enter Valid Email" },
                { status: 400 },
            );
        }

        const apiKey = process.env.RESEND_API_KEY;
        const segmentId = process.env.RESEND_SEGMENT_ID;

        if (!apiKey || !segmentId) {
            return NextResponse.json(
                { error: "Newsletter service is not configured" },
                { status: 500 },
            );
        }

        const normalizedEmail = email.trim().toLowerCase();
        const headers = {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
        };

        const createRes = await fetch("https://api.resend.com/contacts", {
            method: "POST",
            headers,
            body: JSON.stringify({
                email: normalizedEmail,
                unsubscribed: false,
            }),
        });

        if (!createRes.ok && createRes.status !== 409) {
            const errorData = await createRes.json().catch(() => null);
            return NextResponse.json(
                {
                    error:
                        errorData?.message ||
                        "Subscription failed plz try again",
                },
                { status: createRes.status },
            );
        }

        const segmentRes = await fetch(
            `https://api.resend.com/contacts/${encodeURIComponent(normalizedEmail)}/segments/${encodeURIComponent(segmentId)}`,
            {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${apiKey}`,
                },
            },
        );

        if (!segmentRes.ok) {
            const errorData = await segmentRes.json().catch(() => null);
            return NextResponse.json(
                { error: errorData?.message || "Failed to assign segment" },
                { status: segmentRes.status },
            );
        }

        return NextResponse.json(
            { message: "Thank you for subscribing" },
            { status: 201 },
        );
    } catch {
        return NextResponse.json(
            { error: "Failed try again" },
            { status: 500 },
        );
    }
}
