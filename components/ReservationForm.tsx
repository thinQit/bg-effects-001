'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import AnimatedContent from '@/components/ui/effects/animated-content'

interface ReservationFormProps {
  heading?: string
}

export default function ReservationForm({ heading = 'Reservation Request' }: Partial<ReservationFormProps>) {
  const [form, setForm] = useState({ name: '', email: '', date: '', guests: '2' })
  const [message, setMessage] = useState('')

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.date) {
      setMessage('Please complete all required fields.')
      return
    }
    await fetch('/api/reservations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
    setMessage('Reservation request sent successfully.')
  }

  return (
    <AnimatedContent distance={32} direction="vertical" reverse={false} duration={0.8}>
      <section id="reservation" className="py-20 md:py-28">
        <div className="mx-auto max-w-2xl px-4 md:px-6">
          <h2 className="font-serif text-4xl text-[#fafafa]">{heading}</h2>
          <form onSubmit={submit} className="mt-8 space-y-4 rounded-xl border border-[#DDA15E]/20 bg-[#111114]/90 p-6">
            <Input placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <Input placeholder="Email Address" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
            <Input placeholder="Guests" type="number" min={1} value={form.guests} onChange={(e) => setForm({ ...form, guests: e.target.value })} />
            <Button className="w-full bg-[#DDA15E] text-[#09090b] hover:bg-[#DDA15E]/90">Send Request</Button>
            {message && <p className="text-sm text-[#DDA15E]">{message}</p>}
          </form>
        </div>
      </section>
    </AnimatedContent>
  )
}
