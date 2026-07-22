import { Seo } from '@/components/common/Seo'
import { useSiteSettings } from '@/hooks/useSiteSettings'
import { ROUTES } from '@/constants/routes'
import { SITE } from '@/constants/site'
import { LegalPageLayout, LegalSection } from '@/features/legal/components/LegalPageLayout'

const UPDATED_AT = '22 Temmuz 2026'

export default function TermsOfUsePage() {
  const { data: settings } = useSiteSettings()
  const email = settings?.email || 'info@fixmatematik.com'

  return (
    <>
      <Seo
        title={`Kullanım Şartları | ${SITE.name}`}
        description="FixMatematik web sitesini ve öğrenci panelini kullanırken geçerli olan kullanım şartları ve koşulları."
        canonical={`${SITE.url}${ROUTES.termsOfUse}`}
      />
      <LegalPageLayout title="Kullanım Şartları" updatedAt={UPDATED_AT}>
        <LegalSection heading="1. Taraflar ve Kabul">
          <p>
            Bu Kullanım Şartları, {SITE.name} web sitesi ve öğrenci/yönetim panellerini ("Hizmet") kullanan tüm ziyaretçi ve
            kullanıcılar için geçerlidir. Siteyi kullanarak bu şartları kabul etmiş sayılırsınız.
          </p>
        </LegalSection>

        <LegalSection heading="2. Hizmetin Tanımı">
          <p>
            {SITE.name}, LGS ve YKS hazırlığına yönelik canlı ders, video içerik, ödev ve deneme sınavı takibi ile WhatsApp topluluk
            grupları gibi hizmetler sunar. Hizmet kapsamı, içerikler ve özellikler önceden bildirim yapılmaksızın güncellenebilir.
          </p>
        </LegalSection>

        <LegalSection heading="3. Üyelik ve Hesap Güvenliği">
          <p>
            Öğrenci paneline erişim için bir hesap oluşturmanız gerekir. Hesap bilgilerinizin gizliliğinden ve hesabınız üzerinden
            gerçekleştirilen tüm işlemlerden siz sorumlusunuz. Şüpheli bir erişim fark ederseniz bizimle iletişime geçmelisiniz.
          </p>
        </LegalSection>

        <LegalSection heading="4. Kullanım Kuralları">
          <p>Hizmeti kullanırken aşağıdaki davranışlardan kaçınmanız gerekir:</p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Hesabınızı başka kişilerle paylaşmak veya devretmek,</li>
            <li>Ders videoları, materyaller veya diğer içerikleri izinsiz kopyalamak, çoğaltmak veya üçüncü kişilerle paylaşmak,</li>
            <li>Platformun işleyişini bozacak veya kötüye kullanacak herhangi bir eylemde bulunmak,</li>
            <li>Diğer kullanıcıları veya çalışanlarımızı rahatsız edici, hakaret içeren davranışlarda bulunmak.</li>
          </ul>
        </LegalSection>

        <LegalSection heading="5. Fikri Mülkiyet">
          <p>
            Sitede yer alan tüm ders videoları, metinler, grafikler, logo ve diğer materyaller {SITE.name}'e aittir veya lisans altında
            kullanılmaktadır. Önceden yazılı izin alınmaksızın ticari amaçla kullanılamaz veya dağıtılamaz.
          </p>
        </LegalSection>

        <LegalSection heading="6. Ücretlendirme ve Kayıt Süreci">
          <p>
            Paket ve fiyat bilgileri "Paketler" sayfamızda yer alır. Kayıt ve ödeme süreci şu anda WhatsApp veya telefon üzerinden
            ekibimizle iletişime geçilerek yürütülmektedir; bu süreçle ilgili güncel koşullar ekibimiz tarafından ayrıca bildirilir.
          </p>
        </LegalSection>

        <LegalSection heading="7. Sorumluluk Sınırlaması">
          <p>
            Hizmetimizi makul özenle sunmaya çalışsak da, kesintisiz veya hatasız çalışacağını garanti etmiyoruz. {SITE.name}, hizmetin
            kullanımından doğabilecek dolaylı zararlardan yasaların izin verdiği ölçüde sorumlu tutulamaz.
          </p>
        </LegalSection>

        <LegalSection heading="8. Hizmetin Değiştirilmesi ve Sonlandırılması">
          <p>
            Kullanım şartlarını ihlal eden hesapları askıya alma veya sonlandırma hakkımız saklıdır. Hizmetin tamamını veya bir kısmını
            önceden bildirimde bulunarak değiştirme veya sonlandırma hakkını saklı tutarız.
          </p>
        </LegalSection>

        <LegalSection heading="9. Uygulanacak Hukuk">
          <p>Bu Kullanım Şartları, Türkiye Cumhuriyeti yasalarına tabidir ve buna göre yorumlanır.</p>
        </LegalSection>

        <LegalSection heading="10. İletişim">
          <p>
            Bu şartlarla ilgili sorularınız için{' '}
            <a href={`mailto:${email}`} className="text-primary font-medium hover:underline">
              {email}
            </a>{' '}
            adresinden bize ulaşabilirsiniz.
          </p>
        </LegalSection>
      </LegalPageLayout>
    </>
  )
}
