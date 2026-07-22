import * as React from 'react'
import toast from 'react-hot-toast'
import { Loader2, NotebookPen, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { useCreateLessonNote, useDeleteLessonNote, useLessonNotes } from '@/hooks/useLessonNotes'
import { formatDuration } from '@/utils/formatters'
import { useAuth } from '@/contexts/AuthContext'

export function LessonNotes({ lessonId, currentTime }: { lessonId: string; currentTime: number }) {
  const { user } = useAuth()
  const { data: notes, isLoading } = useLessonNotes(lessonId)
  const createNote = useCreateLessonNote(lessonId)
  const deleteNote = useDeleteLessonNote(lessonId)
  const [content, setContent] = React.useState('')

  async function handleAddNote() {
    if (!content.trim() || !user) return
    try {
      await createNote.mutateAsync({
        student_id: user.id,
        lesson_id: lessonId,
        timestamp_seconds: currentTime,
        content: content.trim(),
      })
      setContent('')
    } catch {
      toast.error('Not eklenemedi.')
    }
  }

  async function handleDelete(noteId: string) {
    try {
      await deleteNote.mutateAsync(noteId)
    } catch {
      toast.error('Not silinemedi.')
    }
  }

  return (
    <Card>
      <CardContent className="flex flex-col gap-4 pt-6">
        <div className="flex items-center gap-2">
          <NotebookPen className="size-4" />
          <h3 className="font-semibold">Notlarım</h3>
        </div>

        <div className="flex flex-col gap-2">
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Bu andaki bir notu kaydet..."
            className="min-h-20"
          />
          <Button
            size="sm"
            className="self-start"
            disabled={!content.trim() || createNote.isPending}
            onClick={handleAddNote}
          >
            {createNote.isPending ? <Loader2 className="size-4 animate-spin" /> : null}
            {formatDuration(currentTime)} zamanında not ekle
          </Button>
        </div>

        {isLoading ? (
          <div className="flex flex-col gap-2">
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-12 w-full" />
          </div>
        ) : !notes?.length ? (
          <p className="text-muted-foreground text-sm">Henüz not eklemedin.</p>
        ) : (
          <div className="flex flex-col gap-2">
            {notes.map((note) => (
              <div key={note.id} className="border-border/60 flex items-start justify-between gap-3 rounded-xl border p-3">
                <div>
                  {note.timestamp_seconds != null ? (
                    <span className="text-primary text-xs font-semibold">{formatDuration(note.timestamp_seconds)}</span>
                  ) : null}
                  <p className="text-sm">{note.content}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(note.id)}
                  className="text-muted-foreground hover:text-destructive shrink-0"
                  aria-label="Notu sil"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
