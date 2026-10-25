import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, service, message, type } = body;

    if (!name || !email) {
      return NextResponse.json(
        { error: "Navn og email er påkrævet." },
        { status: 400 }
      );
    }

    const safeName = escapeHtml(String(name));
    const safeEmail = escapeHtml(String(email));
    const safePhone = escapeHtml(String(phone || "Ikke angivet"));
    const safeService = escapeHtml(String(service || "Ikke angivet"));
    const safeMessage = escapeHtml(String(message || "Ingen besked"));
    const formType = type === "quote" ? "Tilbudsforespørgsel" : "Kontaktformular";

    const { error } = await resend.emails.send({
      from: "Alok VVS <noreply@alokvvs.dk>",
      to: "kontakt@alokvvs.dk",
      subject: `${formType}: ${safeName}`,
      html: `
        <h2>${formType}</h2>
        <p><strong>Navn:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Telefon:</strong> ${safePhone}</p>
        <p><strong>Service:</strong> ${safeService}</p>
        <p><strong>Besked:</strong></p>
        <p>${safeMessage.replace(/\n/g, "<br>")}</p>
      `,
    });

    if (error) {
      console.error("Resend error:", error);
      return NextResponse.json(
        { error: "Kunne ikke sende besked." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { error: "Serverfejl. Prøv igen senere." },
      { status: 500 }
    );
  }
}
