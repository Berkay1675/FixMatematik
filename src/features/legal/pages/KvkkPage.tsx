import { Seo } from '@/components/common/Seo'
import { useSiteSettings } from '@/hooks/useSiteSettings'
import { ROUTES } from '@/constants/routes'
import { SITE } from '@/constants/site'
import { LegalPageLayout, LegalSection } from '@/features/legal/components/LegalPageLayout'

const UPDATED_AT = '22 Temmuz 2026'

export default function KvkkPage() {
  const { data: settings } = useSiteSettings()
  const email = settings?.email || 'info@fixmatematik.com'
  const address = settings?.address

  return (
    <>
      <Seo
        title={`KVKK Aydınlatma Metni | ${SITE.name}`}
        description="6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında FixMatematik tarafından hazırlanan aydınlatma metni."
        canonical={`${SITE.url}${ROUTES.kvkk}`}
      />
      <LegalPageLayout title="KVKK Aydınlatma Metni" updatedAt={UPDATED_AT}>
        <LegalSection heading="1. Veri Sorumlusu">
          <p>
            6698 sayılı Kişisel Verilerin Korunması Kanunu ("KVKK") uyarınca, kişisel verileriniz veri sorumlusu sıfatıyla{' '}
            {SITE.name} tarafından aşağıda açıklanan kapsamda işlenmektedir.
          </p>
          {address ? <p>Adres: {address}</p> : null}
          <p>
            E-posta:{' '}
            <a href={`mailto:${email}`} className="text-primary font-medium hover:underline">
              {email}
            </a>
          </p>
        </LegalSection>

        <LegalSection heading="2. Kişisel Verilerin İşlenme Amacı">
          <p>Kişisel verileriniz; üyelik ve hesap işlemlerinizin yürütülmesi, öğrenci panelindeki ders/ödev/sınav içeriklerine</p>
          <p>
            erişiminizin sağlanması, iletişim taleplerinizin yanıtlanması, hizmet kalitesinin artırılması ve yasal yükümlülüklerin
            yerine getirilmesi amacıyla işlenmektedir.
          </p>
        </LegalSection>

        <LegalSection heading="3. İşlenen Kişisel Veri Kategorileri">
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Kimlik verisi: ad, soyad,</li>
            <li>İletişim verisi: e-posta adresi, telefon numarası,</li>
            <li>İşlem güvenliği verisi: şifrelenmiş (hash'lenmiş) şifre bilgisi, oturum kaydı,</li>
            <li>Kullanım/eğitim verisi: ders izleme ilerlemesi, ödev ve sınav tamamlama kayıtları, bırakılan notlar,</li>
            <li>Talep/şikayet yönetimi verisi: iletişim formu ile iletilen mesaj içerikleri.</li>
          </ul>
        </LegalSection>

        <LegalSection heading="4. Kişisel Verilerin Aktarılması">
          <p>
            Veritabanı ve kimlik doğrulama altyapımız Supabase üzerinden sağlanmaktadır; bu nedenle kişisel verileriniz Supabase'in
            barındırma altyapısında, yurt dışında konumlanmış sunucularda işlenebilir. Verileriniz, yasal zorunluluklar dışında pazarlama
            amacıyla üçüncü kişilerle paylaşılmaz.
          </p>
        </LegalSection>

        <LegalSection heading="5. Kişisel Veri Toplamanın Yöntemi ve Hukuki Sebebi">
          <p>
            Kişisel verileriniz, web sitemiz ve öğrenci paneli üzerinden elektronik ortamda, KVKK'nın 5. maddesinde belirtilen "bir
            sözleşmenin kurulması veya ifasıyla doğrudan doğruya ilgili olması", "hukuki yükümlülüğün yerine getirilmesi" ve "açık rıza"
            hukuki sebeplerine dayanılarak toplanmaktadır.
          </p>
        </LegalSection>

        <LegalSection heading="6. KVKK Madde 11 Kapsamındaki Haklarınız">
          <p>KVKK'nın 11. maddesi uyarınca kişisel veri sahibi olarak aşağıdaki haklara sahipsiniz:</p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme,</li>
            <li>İşlenmişse buna ilişkin bilgi talep etme,</li>
            <li>İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme,</li>
            <li>Yurt içinde/yurt dışında aktarıldığı üçüncü kişileri bilme,</li>
            <li>Eksik veya yanlış işlenmiş olması hâlinde düzeltilmesini isteme,</li>
            <li>KVKK'da öngörülen şartlar çerçevesinde silinmesini veya yok edilmesini isteme,</li>
            <li>Düzeltme/silme işlemlerinin, verilerin aktarıldığı üçüncü kişilere bildirilmesini isteme,</li>
            <li>İşlenen verilerin münhasıran otomatik sistemler vasıtasıyla analiz edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme,</li>
            <li>Kanuna aykırı işlenmesi sebebiyle zarara uğramanız hâlinde zararın giderilmesini talep etme.</li>
          </ul>
        </LegalSection>

        <LegalSection heading="7. Başvuru Yöntemi">
          <p>
            Yukarıdaki haklarınızı kullanmak için talebinizi yazılı olarak veya kayıtlı e-posta adresiniz üzerinden{' '}
            <a href={`mailto:${email}`} className="text-primary font-medium hover:underline">
              {email}
            </a>{' '}
            adresine iletebilirsiniz. Başvurunuz, "Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ" hükümleri çerçevesinde en
            kısa sürede ve en geç otuz gün içinde sonuçlandırılır.
          </p>
        </LegalSection>
      </LegalPageLayout>
    </>
  )
}
