import { Award } from 'lucide-react'
import { Container } from '@/components/common/Container'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { Seo } from '@/components/common/Seo'
import { Skeleton } from '@/components/ui/skeleton'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { useExamResultsForStudent } from '@/hooks/useExams'
import { formatDate } from '@/utils/formatters'
import { SITE } from '@/constants/site'

export default function ExamResultsPage() {
  const { data: results, isLoading, isError, refetch } = useExamResultsForStudent()

  return (
    <>
      <Seo title={`Sınav Sonuçlarım | ${SITE.name}`} description="Deneme sınavı sonuçların." />
      <Container className="flex flex-col gap-6 py-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Sınav Sonuçlarım</h1>
          <p className="text-muted-foreground mt-1">Deneme sınavı sonuçlarını ve ders bazlı dağılımını görüntüle.</p>
        </div>

        {isError ? (
          <ErrorState onRetry={() => refetch()} />
        ) : isLoading ? (
          <div className="flex flex-col gap-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-48 w-full" />
            ))}
          </div>
        ) : !results?.length ? (
          <EmptyState icon={Award} title="Henüz sınav sonucun yok" description="Sonuçlar girildiğinde burada görünecek." />
        ) : (
          <div className="flex flex-col gap-4">
            {results.map((result) => (
              <Card key={result.id}>
                <CardContent className="flex flex-col gap-4 pt-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {result.exam.exam_type ? <Badge variant="accent">{result.exam.exam_type}</Badge> : null}
                      <h2 className="font-semibold">{result.exam.title}</h2>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-muted-foreground text-xs">{formatDate(result.exam.exam_date)}</span>
                      <Badge variant="success">Toplam Net: {result.total_net}</Badge>
                    </div>
                  </div>

                  {result.subjects.length ? (
                    <div className="border-border/60 overflow-hidden rounded-xl border">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Ders</TableHead>
                            <TableHead>Doğru</TableHead>
                            <TableHead>Yanlış</TableHead>
                            <TableHead>Boş</TableHead>
                            <TableHead>Net</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {result.subjects.map((subject) => (
                            <TableRow key={subject.id}>
                              <TableCell className="font-medium">{subject.subject}</TableCell>
                              <TableCell>{subject.correct}</TableCell>
                              <TableCell>{subject.wrong}</TableCell>
                              <TableCell>{subject.blank}</TableCell>
                              <TableCell>{subject.net}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  ) : null}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </Container>
    </>
  )
}
