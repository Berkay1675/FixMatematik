import * as React from 'react'
import { Settings2, Users } from 'lucide-react'
import { AdminPageHeader } from '@/components/admin/AdminPageHeader'
import { Container } from '@/components/common/Container'
import { EmptyState } from '@/components/common/EmptyState'
import { ErrorState } from '@/components/common/ErrorState'
import { Seo } from '@/components/common/Seo'
import { Skeleton } from '@/components/ui/skeleton'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { useAllProfilesAdmin } from '@/hooks/useUsersAdmin'
import { formatDate } from '@/utils/formatters'
import { SITE } from '@/constants/site'
import { UserManageDialog } from '@/features/admin/users/components/UserManageDialog'
import type { ProfileRow } from '@/types/database'

export default function UsersAdminPage() {
  const { data: profiles, isLoading, isError, refetch } = useAllProfilesAdmin()
  const [selected, setSelected] = React.useState<ProfileRow | null>(null)

  return (
    <>
      <Seo title={`Kullanıcılar | ${SITE.name} Admin`} description="Kullanıcıları ve rollerini yönetin." />
      <Container className="flex flex-col gap-6 py-8">
        <AdminPageHeader title="Kullanıcılar" description="Kullanıcı rollerini ve kurs kayıtlarını yönetin." />

        {isError ? (
          <ErrorState onRetry={() => refetch()} />
        ) : isLoading ? (
          <Skeleton className="h-64 w-full" />
        ) : !profiles?.length ? (
          <EmptyState icon={Users} title="Henüz kullanıcı yok" />
        ) : (
          <div className="border-border/60 overflow-hidden rounded-2xl border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Ad</TableHead>
                  <TableHead>E-posta</TableHead>
                  <TableHead>Rol</TableHead>
                  <TableHead>Kayıt Tarihi</TableHead>
                  <TableHead className="text-right">İşlemler</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {profiles.map((profile) => (
                  <TableRow key={profile.id}>
                    <TableCell className="font-medium">{profile.full_name || '—'}</TableCell>
                    <TableCell className="text-muted-foreground">{profile.email}</TableCell>
                    <TableCell>
                      {profile.role === 'admin' ? <Badge variant="accent">Yönetici</Badge> : <Badge variant="outline">Öğrenci</Badge>}
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">{formatDate(profile.created_at)}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon" onClick={() => setSelected(profile)} aria-label="Kullanıcıyı yönet">
                        <Settings2 className="size-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </Container>

      <UserManageDialog user={selected} onOpenChange={(open) => !open && setSelected(null)} />
    </>
  )
}
