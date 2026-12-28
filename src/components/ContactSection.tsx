import React, { useState } from 'react'
import { ScrollReveal } from './MotionSystem'
import { ContactChannelsCard } from './ContactChannelsCard'
import { Mail, Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'
import { personalBrand } from '../data/profile'

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState<string>('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (
      status === 'submitting'
      || !formData.name.trim()
      || !formData.email.trim()
      || !formData.message.trim()
    ) {
      return
    }

    const submittedName = formData.name.trim()
    const submittedEmail = formData.email.trim()
    const submittedMessage = formData.message.trim()
    const controller = new AbortController()
    const timeoutId = window.setTimeout(() => controller.abort(), 20_000)

    setStatus('submitting')
    setErrorMessage('')

    try {
      const endpoint = (import.meta as { env?: { VITE_CONTACT_ENDPOINT?: string } }).env?.VITE_CONTACT_ENDPOINT
        || 'https://formsubmit.co/ajax/contact@lakshithreddy.dev'

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          name: submittedName,
          email: submittedEmail,
          message: submittedMessage,
          _subject: `Portfolio Message from ${submittedName}`,
          _template: 'table',
        }),
      })

      if (!response.ok) {
        throw new Error(`Contact service rejected the request with status ${response.status}`)
      }

      const result: unknown = await response.json().catch(() => null)
      const serviceAccepted = (
        typeof result === 'object'
        && result !== null
        && 'success' in result
        && (result.success === true || result.success === 'true')
      )

      if (!serviceAccepted) {
        throw new Error('Contact service did not provide an explicit acceptance confirmation')
      }

      setStatus('success')
      setFormData({ name: '', email: '', message: '' })
      window.setTimeout(() => setStatus('idle'), 6000)
    } catch (error) {
      setStatus('error')
      setErrorMessage(
        error instanceof Error && error.name === 'AbortError'
          ? 'The request timed out. Please try again or use direct email.'
          : 'Your message could not be confirmed as sent. Please try again or use direct email.'
      )
    } finally {
      window.clearTimeout(timeoutId)
    }
  }

  const mailtoHref = `mailto:${personalBrand.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${formData.name || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
  )}`

  return (
    <section id="contact" className="w-full py-16 sm:py-20">
      <ScrollReveal className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-12" amount={0.06}>
        <div className="mb-10 max-w-2xl">
          <div className="mb-3 flex items-center gap-2.5 font-mono-tech text-[12px] font-semibold uppercase tracking-[0.14em] text-[#56A5FF]">
            <span className="h-[1px] w-5 bg-[#387BFF]" aria-hidden="true" />
            <span>Contact</span>
          </div>
          <h1 className="font-display text-[34px] font-bold tracking-[-0.025em] text-[#F1F3F6] sm:text-[46px]">
            Let&apos;s build something meaningful.
          </h1>
          <p className="mt-3 text-[15px] leading-relaxed text-[#AAB5C4]">
            Interested in collaborating on AI products, developer tools, software engineering internships, or experimental builds? Reach out directly.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-5">
          <ContactChannelsCard />

          <div className="md:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="space-y-4 rounded-xl border border-[#AAB5C4]/14 bg-[#171E29] p-6 sm:p-8"
            >
              <div>
                <label htmlFor="contact-name" className="mb-1.5 block font-mono-tech text-[12px] font-medium text-[#AAB5C4]">
                  Your Name <span aria-hidden="true" className="text-[#56A5FF]">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  type="text"
                  required
                  disabled={status === 'submitting'}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Ada Lovelace"
                  className="min-h-[44px] w-full rounded-lg border border-[#AAB5C4]/18 bg-[#0B0F16] px-4 py-2.5 text-[14px] text-[#F1F3F6] placeholder:text-[#8D9BAE] transition-colors focus:border-[#387BFF] focus:outline-none disabled:opacity-60"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-1.5 block font-mono-tech text-[12px] font-medium text-[#AAB5C4]">
                  Email Address <span aria-hidden="true" className="text-[#56A5FF]">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  autoComplete="email"
                  type="email"
                  required
                  disabled={status === 'submitting'}
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="ada@computing.org"
                  className="min-h-[44px] w-full rounded-lg border border-[#AAB5C4]/18 bg-[#0B0F16] px-4 py-2.5 text-[14px] text-[#F1F3F6] placeholder:text-[#8D9BAE] transition-colors focus:border-[#387BFF] focus:outline-none disabled:opacity-60"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1.5 block font-mono-tech text-[12px] font-medium text-[#AAB5C4]">
                  Message <span aria-hidden="true" className="text-[#56A5FF]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  disabled={status === 'submitting'}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me what you are building or exploring..."
                  className="w-full resize-none rounded-lg border border-[#AAB5C4]/18 bg-[#0B0F16] px-4 py-2.5 text-[14px] text-[#F1F3F6] placeholder:text-[#8D9BAE] transition-colors focus:border-[#387BFF] focus:outline-none disabled:opacity-60"
                />
              </div>

              {status === 'success' && (
                <div role="status" aria-live="polite" className="flex items-start gap-2.5 rounded-lg border border-emerald-500/35 bg-emerald-500/10 p-3.5 text-[13.5px] text-emerald-200">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
                  <div>
                    <div className="font-semibold">Transmission Dispatched!</div>
                    <div className="text-emerald-200/85">Your message has been sent directly to {personalBrand.email}.</div>
                  </div>
                </div>
              )}

              {status === 'error' && (
                <div role="alert" aria-live="assertive" className="flex flex-col gap-2.5 rounded-lg border border-rose-500/35 bg-rose-500/10 p-3.5 text-[13px] text-rose-200">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
                    <div>
                      <div className="font-semibold">Unable to dispatch automatically</div>
                      <div className="text-[12px] text-rose-200/85">{errorMessage || 'Network error occurred.'}</div>
                    </div>
                  </div>
                  <a
                    href={mailtoHref}
                    className="inline-flex min-h-[40px] w-fit items-center gap-1.5 rounded-md bg-rose-600 px-3 py-1.5 text-[12px] font-semibold text-white transition-colors hover:bg-rose-500 no-underline"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    Open Email Client to Send Directly
                  </a>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#2463EB] py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#1D5CE0] disabled:opacity-60 cursor-pointer"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </ScrollReveal>
    </section>
  )
}
