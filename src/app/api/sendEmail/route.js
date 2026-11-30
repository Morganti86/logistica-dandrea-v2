
import nodemailer from "nodemailer";

export async function POST(request) {
  try {
    const { name, email, tel, message, website } = await request.json();

    // Honeypot: si está completo, ignoramos el envío
    if (typeof website === "string" && website.trim() !== "") {
      return Response.json({ success: true });
    }

    const transporter = nodemailer.createTransport({
      host: process.env.ZOHO_SMTP_HOST,
      port: Number(process.env.ZOHO_SMTP_PORT || 465),
      secure: Number(process.env.ZOHO_SMTP_PORT || 465) === 465,
      auth: {
        user: process.env.ZOHO_USER,
        pass: process.env.ZOHO_PASS,
      },
    });

    await transporter.sendMail({
      from: {
        name: "Logística D'Andrea - Web",
        address: process.env.ZOHO_FROM,
      },
      replyTo: email,
      to: process.env.ZOHO_TO,
      subject: `Nuevo mensaje del formulario - ${email}`,
      text: `Nombre: ${name}\nEmail: ${email}\nTeléfono: ${tel}\nMensaje:\n${message}`,
    });

    return Response.json({ success: true });
  } catch (error) {
    console.error("Error al enviar email:", error);

    return Response.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    );
  }
}
