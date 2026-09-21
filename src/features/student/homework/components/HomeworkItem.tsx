import * as React from 'react'
import toast from 'react-hot-toast'
import { CheckCircle2, FileCheck2, Link as LinkIcon, Loader2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { useUpsertHomeworkCompletion } from '@/hooks/useHomework'
import { useAuth } from '@/contexts/AuthContext'
import { formatDateTime } from '@/utils/formatters'
import type { HomeworkWithCompletion } from '@/types/content'

export function HomeworkItem({ homework }: { homework: HomeworkWithCompletion }) {
  const { user } = useAuth()
  const upsertMutation = useUpsertHomeworkCompletion()
  const [note, setNote] = React.useState(homework.completion?.note ?? '')

  const isCompleted = homework.completion?.is_completed ?? false
  const isOverdue = !isCompleted && new Date(homework.due_date) < new Date()

  async function handleToggle(checked: boolean) {
    if (!user) return
    try {
      await upsertMutation.mutateAsync({
        homework_id: homework.id,
        student_id: user.id,
        is_completed: checked,
        note: note.trim() || null,
        completed_at: checked ? new Date().toISOString() : null,
      })
      toast.success(checked ? 'Ödev tamamlandı olarak işaretlendi.' : 'Ödev tamamlanmadı olarak işaretlendi.')
    } catch {
      toast.error('Bir hata oluştu.')
    }
  }

  async function handleSaveNote() {
    if (!user) return
    try {
      await upsertMutation.mutateAsync({
        homework_id: homework.id,
        student_id: user.id,
        is_completed: isCompleted,
        note: note.trim() || null,
        completed_at: homework.completion?.completed_at ?? null,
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
              {homework.course ? <Badge variant="accent">{homework.course.title}</Badge> : <Badge variant="outline">Genel</Badge>}
              {isCompleted ? <Badge variant="success">Tamamlandı</Badge> : null}
              {isOverdue ? <Badge variant="warning">Süresi geçti</Badge> : null}
            </div>
            <h2 className="mt-1 font-semibold">{homework.title}</h2>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground text-xs whitespace-nowrap">Son tarih: {formatDateTime(homework.due_date)}</span>
            <Switch checked={isCompleted} onCheckedChange={handleToggle} disabled={upsertMutation.isPending} />
          </div>
        </div>

        {homework.description ? <p className="text-muted-foreground leading-relaxed">{homework.description}</p> : null}

        <div className="flex flex-wrap items-center gap-4">
          {homework.resource_url ? (
            <a
              href={homework.resource_url}
              target="_blank"
              rel="noreferrer"
              className="text-primary inline-flex w-fit items-center gap-1.5 text-sm font-medium hover:underline"
            >
              <LinkIcon className="size-3.5" />
              Kaynağı Aç
            </a>
          ) : null}
          {homework.solution_url ? (
            <a
              href={homework.solution_url}
              target="_blank"
              rel="noreferrer"
              className="text-success inline-flex w-fit items-center gap-1.5 text-sm font-medium hover:underline"
            >
              <FileCheck2 className="size-3.5" />
              Çözümü Gör
            </a>
          ) : null}
        </div>

        <div className="flex flex-col gap-2">
          <Textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Opsiyonel not veya bağlantı ekle..."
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
