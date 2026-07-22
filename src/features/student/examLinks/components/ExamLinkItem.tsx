import * as React from 'react'
import toast from 'react-hot-toast'
import { CheckCircle2, ExternalLink, Loader2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { useUpsertExamLinkCompletion } from '@/hooks/useExamLinks'
import { useAuth } from '@/contexts/AuthContext'
import { formatDateTime } from '@/utils/formatters'
import type { ExamLinkWithCompletion } from '@/types/content'

export function ExamLinkItem({ examLink }: { examLink: ExamLinkWithCompletion }) {
  const { user } = useAuth()
  const upsertMutation = useUpsertExamLinkCompletion()
  const [note, setNote] = React.useState(examLink.completion?.note ?? '')

  const isCompleted = examLink.completion?.is_completed ?? false
  const isPast = !isCompleted && new Date(examLink.exam_date) < new Date()

  async function handleToggle(checked: boolean) {
    if (!user) return
    try {
      await upsertMutation.mutateAsync({
        exam_link_id: examLink.id,
        student_id: user.id,
        is_completed: checked,
        note: note.trim() || null,
        completed_at: checked ? new Date().toISOString() : null,
      })
      toast.success(checked ? 'Sınav tamamlandı olarak işaretlendi.' : 'Sınav tamamlanmadı olarak işaretlendi.')
    } catch {
      toast.error('Bir hata oluştu.')
    }
  }

  async function handleSaveNote() {
    if (!user) return
    try {
      await upsertMutation.mutateAsync({
        exam_link_id: examLink.id,
        student_id: user.id,
        is_completed: isCompleted,
        note: note.trim() || null,
        completed_at: examLink.completion?.completed_at ?? null,
      })
      toast.success('Not kaydedildi.')
    } catch {
      toast.error('Not kaydedilemedi.')
    }
  }

  return (
    <Card>
      <CardContent className="flex flex-col gap-3 pt-6">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              {examLink.course ? <Badge variant="accent">{examLink.course.title}</Badge> : <Badge variant="outline">Genel</Badge>}
              {isCompleted ? <Badge variant="success">Tamamlandı</Badge> : null}
              {isPast ? <Badge variant="warning">Süresi geçti</Badge> : null}
            </div>
            <h2 className="mt-1 font-semibold">{examLink.title}</h2>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground text-xs whitespace-nowrap">Sınav tarihi: {formatDateTime(examLink.exam_date)}</span>
            <Switch checked={isCompleted} onCheckedChange={handleToggle} disabled={upsertMutation.isPending} />
          </div>
        </div>

        {examLink.description ? <p className="text-muted-foreground leading-relaxed">{examLink.description}</p> : null}

        {examLink.resource_url ? (
          <a
            href={examLink.resource_url}
            target="_blank"
            rel="noreferrer"
            className="text-primary inline-flex w-fit items-center gap-1.5 text-sm font-medium hover:underline"
          >
            <ExternalLink className="size-3.5" />
            Sınava Git
          </a>
        ) : null}

        <div className="flex flex-col gap-2">
          <Textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Opsiyonel not ekle..."
            className="min-h-16"
          />
          <Button size="sm" variant="outline" className="self-start" disabled={upsertMutation.isPending} onClick={handleSaveNote}>
            {upsertMutation.isPending ? <Loader2 className="size-4 animate-spin" /> : <CheckCircle2 className="size-4" />}
            Notu Kaydet
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
