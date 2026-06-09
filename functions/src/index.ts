import { onDocumentCreated } from "firebase-functions/v2/firestore";
import { Resend } from "resend";

const TU_EMAIL = "joahern8@gmail.com";

export const onNewWaitlistEntry = onDocumentCreated(
  "waitlist/{docId}",
  async (event) => {
    const data = event.data?.data();
    if (!data) return;

    const resend = new Resend(process.env.RESEND_API_KEY);

    // Email a vos
    await resend.emails.send({
      from: "ReviewShield <onboarding@resend.dev>",
      to: TU_EMAIL,
      subject: `🔔 Nuevo lead: ${data.nombre} (${data.tipoNegocio} en ${data.ciudad})`,
      html: `
        <h2>Nuevo lead en la waitlist</h2>
        <p><strong>Nombre:</strong> ${data.nombre}</p>
        <p><strong>Email:</strong> ${data.email}</p>
        <p><strong>Negocio:</strong> ${data.tipoNegocio}</p>
        <p><strong>Ciudad:</strong> ${data.ciudad}</p>
        <p><strong>WhatsApp:</strong> ${data.telefono || "No dejó"}</p>
      `,
    });

    // Email de confirmación al lead
    await resend.emails.send({
      from: "Joaquin de ReviewShield <onboarding@resend.dev>",
      to: data.email,
      subject: "✅ Estás en la lista — te aviso cuando abra la beta",
      html: `
        <div style="font-family:sans-serif;max-width:480px;margin:0 auto;padding:32px 24px">
          <h1 style="font-size:22px">¡Hola ${data.nombre.split(" ")[0]}! 👋</h1>
          <p style="color:#444;line-height:1.6">
            Ya estás en la lista de espera de <strong>ReviewShield</strong>.
          </p>
          <p style="color:#444;line-height:1.6">
            Los primeros <strong>20 negocios</strong> entran a la beta completamente gratis. 
            Te contacto personalmente cuando esté listo.
          </p>
          <p style="color:#444;line-height:1.6">
            Si querés contarme más sobre tu negocio, respondé este email directamente.
          </p>
          <p style="margin-top:24px;color:#444">
            — Joaquin<br>
            <span style="color:#999;font-size:13px">Fundador de ReviewShield · Comodoro Rivadavia 🇦🇷</span>
          </p>
        </div>
      `,
    });
  }
);