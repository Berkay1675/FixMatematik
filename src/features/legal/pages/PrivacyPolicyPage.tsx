import { Link } from 'react-router-dom'
import { Seo } from '@/components/common/Seo'
import { useSiteSettings } from '@/hooks/useSiteSettings'
import { ROUTES } from '@/constants/routes'
import { SITE } from '@/constants/site'
import { LegalPageLayout, LegalSection } from '@/features/legal/components/LegalPageLayout'

const UPDATED_AT = '22 Temmuz 2026'

export default function PrivacyPolicyPage() {
  const { data: settings } = useSiteSettings()
  const email = settings?.email || 'info@fixmatematik.com'
  const phone = settings?.phone

  return (
    <>
      <Seo
        title={`Gizlilik Politikası | ${SITE.name}`}
        description="FixMatematik olarak kişisel verilerinizi nasıl topladığımızı, kullandığımızı ve koruduğumuzu açıklayan gizlilik politikamız."
        canonical={`${SITE.url}${ROUTES.privacyPolicy}`}
      />
      <LegalPageLayout title="Gizlilik Politikası" updatedAt={UPDATED_AT}>
        <LegalSection heading="1. Giriş">
          <p>
            Bu Gizlilik Politikası, {SITE.name} ("biz", "bize" veya "FixMatematik") tarafından işletilen web sitesi ve öğrenci/yönetim
            panelleri üzerinden topladığımız kişisel verilerin nasıl işlendiğini açıklar. Siteyi kullanarak bu politikada açıklanan
            uygulamaları kabul etmiş olursunuz.
          </p>
        </LegalSection>

        <LegalSection heading="2. Topladığımız Bilgiler">
          <p>Hizmetlerimizi sunabilmek için aşağıdaki bilgileri toplayabiliriz:</p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>Hesap oluştururken paylaştığınız ad soyad, e-posta adresi ve (opsiyonel) telefon numarası,</li>
            <li>Şifreniz — sunucularımızda okunabilir biçimde değil, güvenli biçimde şifrelenmiş (hash'lenmiş) olarak saklanır,</li>
            <li>İletişim formu üzerinden bize ilettiğiniz ad, e-posta, telefon, konu ve mesaj içeriği,</li>
            <li>
              Öğrenci panelindeki kullanım verileri: izlediğiniz dersler, ders ilerleme durumunuz, ödev/sınav tamamlama işaretlemeleri ve
              bırakabildiğiniz notlar,
            </li>
            <li>Tema tercihi (açık/koyu mod) gibi teknik ayarlar.</li>
          </ul>
        </LegalSection>

        <LegalSection heading="3. Bilgilerin Kullanım Amacı">
          <p>Topladığımız bilgileri; hesabınızı oluşturmak ve yönetmek, size ders/ödev/sınav içeriklerine erişim sağlamak, iletişim</p>
          <p>
            taleplerinize yanıt vermek, hizmetlerimizi geliştirmek ve yasal yükümlülüklerimizi yerine getirmek amacıyla kullanırız. Bilgileriniz
            pazarlama amacıyla üçüncü taraflara satılmaz veya kiralanmaz.
          </p>
        </LegalSection>

        <LegalSection heading="4. Çerezler ve Yerel Depolama">
          <p>
            Sitemiz, oturumunuzu açık tutmak ve tema tercihinizi hatırlamak için tarayıcınızın yerel depolama alanını (localStorage)
            kullanır. Reklam veya izleme amaçlı üçüncü taraf çerezleri kullanmıyoruz.
          </p>
        </LegalSection>

        <LegalSection heading="5. Üçüncü Taraf Hizmet Sağlayıcılar">
          <p>
            Kimlik doğrulama ve veritabanı altyapımız için Supabase hizmetini kullanıyoruz; bu nedenle verileriniz Supabase'in sunucularında
            barındırılır. Topluluk grupları için WhatsApp'a yönlendiren bağlantılar sunuyoruz; WhatsApp üzerinden paylaştığınız bilgiler
            WhatsApp'ın kendi gizlilik politikasına tabidir.
          </p>
        </LegalSection>

        <LegalSection heading="6. Veri Güvenliği">
          <p>
            Verilerinizi yetkisiz erişime, kayba veya kötüye kullanıma karşı korumak için makul teknik ve idari önlemler alıyoruz. Ancak
            internet üzerinden hiçbir iletim yönteminin %100 güvenli olmadığını hatırlatırız.
          </p>
        </LegalSection>

        <LegalSection heading="7. Veri Saklama Süresi">
          <p>
            Kişisel verilerinizi, hesabınız aktif olduğu sürece ve yasal yükümlülüklerimizi yerine getirmek için gerekli olan süre boyunca
            saklarız. Hesabınızın silinmesini talep ettiğinizde verileriniz mevzuata aykırı olmayacak şekilde silinir veya anonim hale
            getirilir.
          </p>
        </LegalSection>

        <LegalSection heading="8. Haklarınız">
          <p>
            Türk hukuku kapsamındaki kişisel veri haklarınızın (erişim, düzeltme, silme, itiraz vb.) tam listesi için{' '}
            <Link to={ROUTES.kvkk} className="text-primary font-medium hover:underline">
              KVKK Aydınlatma Metni
            </Link>{' '}
            sayfamızı inceleyebilirsiniz.
          </p>
        </LegalSection>

        <LegalSection heading="9. Değişiklikler">
          <p>
            Bu politikayı zaman zaman güncelleyebiliriz. Önemli değişiklikler bu sayfada yayımlanarak yürürlüğe girer.
          </p>
        </LegalSection>

        <LegalSection heading="10. İletişim">
          <p>
            Gizlilik uygulamalarımız hakkında sorularınız için{' '}
            <a href={`mailto:${email}`} className="text-primary font-medium hover:underline">
              {email}
            </a>{' '}
            adresinden{phone ? (
              <>
                {' '}
                veya{' '}
                <a href={`tel:${phone}`} className="text-primary font-medium hover:underline">
                  {phone}
                </a>{' '}
                numarasından
              </>
            ) : null}{' '}
            bize ulaşabilirsiniz.
          </p>
        </LegalSection>
      </LegalPageLayout>
    </>
  )
}
