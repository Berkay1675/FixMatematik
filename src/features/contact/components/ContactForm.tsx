import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import toast from 'react-hot-toast'
import { Loader2, Send } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { useSubmitContactMessage } from '@/hooks/useContactForm'

const contactSchema = z.object({
  name: z.string().min(2, 'Adınızı giriniz.'),
  email: z.string().email('Geçerli bir e-posta adresi giriniz.'),
  phone: z.string().optional(),
  subject: z.string().min(2, 'Konu giriniz.'),
  message: z.string().min(10, 'Mesajınız en az 10 karakter olmalıdır.'),
})

type ContactFormValues = z.infer<typeof contactSchema>

export function ContactForm() {
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', email: '', phone: '', subject: 'Genel', message: '' },
  })

  const { mutateAsync, isPending } = useSubmitContactMessage()

  async function onSubmit(values: ContactFormValues) {
    try {
      await mutateAsync({ ...values, phone: values.phone || null })
      toast.success('Mesajınız iletildi, en kısa sürede size dönüş yapacağız.')
      form.reset()
    } catch {
      toast.error('Mesajınız gönderilemedi. Lütfen tekrar deneyin.')
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Ad Soyad</FormLabel>
                <FormControl>
                  <Input placeholder="Adınız Soyadınız" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>E-posta</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="ornek@eposta.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Telefon (opsiyonel)</FormLabel>
                <FormControl>
                  <Input type="tel" placeholder="05XX XXX XX XX" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="subject"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Konu</FormLabel>
                <FormControl>
                  <Input placeholder="Konu" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Mesajınız</FormLabel>
              <FormControl>
                <Textarea placeholder="Mesajınızı buraya yazın..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" size="lg" disabled={isPending} className="self-start">
          {isPending ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
          Gönder
        </Button>
      </form>
    </Form>
  )
}
