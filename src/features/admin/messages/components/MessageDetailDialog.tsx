import toast from 'react-hot-toast'
import { Loader2, Mail, Phone, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { useDeleteContactMessage, useSetContactMessageRead } from '@/hooks/useContactMessages'
import { formatDateTime } from '@/utils/formatters'
import type { ContactMessageRow } from '@/types/database'

type MessageDetailDialogProps = {
  message: ContactMessageRow | null
  onOpenChange: (open: boolean) => void
  onDeleted: () => void
}

export function MessageDetailDialog({ message, onOpenChange, onDeleted }: MessageDetailDialogProps) {
  const setRead = useSetContactMessageRead()
  const deleteMutation = useDeleteContactMessage()

  async function handleToggleRead() {
    if (!message) return
    try {
      await setRead.mutateAsync({ id: message.id, isRead: !message.is_read })
    } catch {
      toast.error('Durum güncellenemedi.')
    }
  }

  async function handleDelete() {
    if (!message) return
    try {
      await deleteMutation.mutateAsync(message.id)
      toast.success('Mesaj silindi.')
      onDeleted()
    } catch {
      toast.error('Mesaj silinemedi.')
    }
  }

  return (
    <Dialog open={Boolean(message)} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {message?.name}
            {message && !message.is_read ? <Badge variant="accent">Yeni</Badge> : null}
          </DialogTitle>
        </DialogHeader>
        {message ? (
          <div className="flex flex-col gap-4">
            <div className="text-muted-foreground flex flex-col gap-1 text-sm">
              <a href={`mailto:${message.email}`} className="hover:text-primary flex items-center gap-2">
                <Mail className="size-4" /> {message.email}
              </a>
              {message.phone ? (
                <a href={`tel:${message.phone}`} className="hover:text-primary flex items-center gap-2">
                  <Phone className="size-4" /> {message.phone}
                </a>
              ) : null}
              <span>{formatDateTime(message.created_at)}</span>
            </div>
            <div>
              <p className="text-sm font-semibold">{message.subject}</p>
              <p className="mt-2 text-sm leading-relaxed whitespace-pre-wrap">{message.message}</p>
            </div>
            <div className="flex justify-between gap-2 pt-2">
              <Button variant="outline" size="sm" onClick={handleToggleRead} disabled={setRead.isPending}>
                {setRead.isPending ? <Loader2 className="size-4 animate-spin" /> : null}
                {message.is_read ? 'Okunmadı işaretle' : 'Okundu işaretle'}
              </Button>
              <Button variant="destructive" size="sm" onClick={handleDelete} disabled={deleteMutation.isPending}>
                {deleteMutation.isPending ? <Loader2 className="size-4 animate-spin" /> : <Trash2 className="size-4" />}
                Sil
              </Button>
            </div>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  )
}
