'use server'

export type ContactFormState = {
  status: 'idle' | 'success' | 'error'
  message: string
}

export async function sendContactForm(
  _prev: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  try {
    const name = String(formData.get('name') ?? '').trim()
    const whatsapp = String(formData.get('whatsapp') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const subject = String(formData.get('subject') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()

    if (!name || !message) {
      return { status: 'error', message: 'Por favor, preencha nome e mensagem.' }
    }

    // ──────────────────────────────────────────────────────────────
    //  INTEGRAÇÃO DE E-MAIL
    //  Para ativar o envio real de e-mail, configure a variável de
    //  ambiente CONTACT_EMAIL e instale um provider (ex: Resend, Nodemailer).
    //
    //  Exemplo com Resend:
    //  const resend = new Resend(process.env.RESEND_API_KEY)
    //  await resend.emails.send({
    //    from: 'site@hotelfazendabufalos.com.br',
    //    to: process.env.CONTACT_EMAIL ?? '',
    //    subject: `[Site] ${subject || 'Contato'} — ${name}`,
    //    text: `Nome: ${name}\nWhatsApp: ${whatsapp}\nE-mail: ${email}\n\n${message}`,
    //  })
    // ──────────────────────────────────────────────────────────────

    console.log('[Contato]', { name, whatsapp, email, subject, message })

    return {
      status: 'success',
      message: 'Mensagem enviada! Entraremos em contato em breve.',
    }
  } catch {
    return {
      status: 'error',
      message: 'Erro ao enviar mensagem. Tente pelo WhatsApp.',
    }
  }
}

export type BookingFormState = {
  status: 'idle' | 'success' | 'error'
  message: string
}

export async function sendBookingForm(
  _prev: BookingFormState,
  formData: FormData,
): Promise<BookingFormState> {
  try {
    const name = String(formData.get('name') ?? '').trim()
    const phone = String(formData.get('phone') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const checkin = String(formData.get('checkin') ?? '').trim()
    const checkout = String(formData.get('checkout') ?? '').trim()
    const guests = String(formData.get('guests') ?? '').trim()
    const children = String(formData.get('children') ?? '').trim()
    const type = String(formData.get('type') ?? '').trim()
    const preferences = String(formData.get('preferences') ?? '').trim()
    const notes = String(formData.get('notes') ?? '').trim()

    if (!name || !phone || !checkin || !checkout) {
      return {
        status: 'error',
        message: 'Preencha nome, telefone e as datas de check-in e check-out.',
      }
    }

    // ──────────────────────────────────────────────────────────────
    //  INTEGRAÇÃO DE E-MAIL / RESERVAS
    //  Configure BOOKING_EMAIL e instale um provider de e-mail.
    // ──────────────────────────────────────────────────────────────

    console.log('[Reserva]', { name, phone, email, checkin, checkout, guests, children, type, preferences, notes })

    return {
      status: 'success',
      message: 'Solicitação de reserva enviada! Confirmaremos por WhatsApp ou e-mail em até 24h.',
    }
  } catch {
    return {
      status: 'error',
      message: 'Erro ao enviar. Tente pelo WhatsApp.',
    }
  }
}
