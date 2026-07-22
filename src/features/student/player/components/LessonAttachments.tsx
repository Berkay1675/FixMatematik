import { FileDown } from 'lucide-react'
import type { LessonAttachmentRow } from '@/types/database'
import { Card, CardContent } from '@/components/ui/card'

export function LessonAttachments({ attachments }: { attachments: LessonAttachmentRow[] }) {
  if (!attachments.length) return null

  return (
    <Card>
      <CardContent className="flex flex-col gap-3 pt-6">
        <h3 className="font-semibold">Ders Materyalleri</h3>
        <div className="flex flex-col gap-2">
          {attachments.map((attachment) => (
            <a
              key={attachment.id}
              href={attachment.file_url}
              target="_blank"
              rel="noreferrer"
              className="border-border/60 hover:border-primary/40 hover:bg-secondary flex items-center gap-3 rounded-xl border p-3 text-sm transition-colors"
            >
              <span className="bg-accent text-primary flex size-9 shrink-0 items-center justify-center rounded-lg">
                <FileDown className="size-4" />
              </span>
              <span className="font-medium">{attachment.label}</span>
            </a>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
