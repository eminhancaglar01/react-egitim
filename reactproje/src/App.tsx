import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import CodeBlock from './components/CodeBlock';
import QuizComponent from './components/QuizComponent';
import type { ContentTab } from './types';
import './App.css';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ContentTab>('giris');
  const [demoCounter, setDemoCounter] = useState<number>(0);

  const tsxCodeSample = `// TSX söz dizimi: props sözleşmesi + koşullu render
interface TitleProps {
  text: string;
  highlight?: boolean;
  level?: 1 | 2 | 3;
}

export const ModernTitle = ({ text, highlight = false, level = 1 }: TitleProps) => {
  const Tag = \`h\${level}\` as keyof JSX.IntrinsicElements;

  return (
    <Tag className={highlight ? 'title title--active' : 'title'}>
      {text}
    </Tag>
  );
};`;

  const propsCodeSample = `// Karmaşık veri tiplerini güvenli şekilde props olarak taşıma
export interface Student {
  id: number;
  name: string;
  department: 'Software' | 'Computer' | 'AI';
  gpa: number;
  isActive: boolean;
}

interface StudentListProps {
  students: Student[];
  onSelectStudent: (student: Student) => void;
}

export const StudentRegistry = ({ students, onSelectStudent }: StudentListProps) => (
  <ul>
    {students.map((student) => (
      <li key={student.id}>
        <button onClick={() => onSelectStudent(student)}>
          {student.name} - GPA: {student.gpa.toFixed(2)}
        </button>
      </li>
    ))}
  </ul>
);`;

  const hooksCodeSample = `// useState ve useEffect ile tip güvenli durum yönetimi
import { useEffect, useState } from 'react';

type RequestStatus = 'idle' | 'loading' | 'success' | 'error';

interface UserState {
  status: RequestStatus;
  username: string | null;
}

export const AuthStatus = () => {
  const [user, setUser] = useState<UserState>({
    status: 'idle',
    username: null,
  });

  useEffect(() => {
    if (user.status === 'success' && user.username) {
      document.title = \`Hoş geldin, \${user.username}\`;
    }
  }, [user.status, user.username]);

  return (
    <button onClick={() => setUser({ status: 'success', username: 'Mühendis' })}>
      Giriş Yap
    </button>
  );
};`;

  const renderTabContent = () => {
    switch (activeTab) {
      case 'giris':
        return (
          <div className="tab-pane fade-in">
            <span className="section-kicker">Başlangıç rotası</span>
            <h2>React ve TypeScript ile güvenli arayüz geliştirme</h2>
            <p className="lead-text">
              Bu portal, React bileşenlerini TSX ile yazarken kullanılan temel kavramları yalnızca tanıtmakla kalmaz; her kavramın gerçek projelerde hangi problemi çözdüğünü de açıklar. Hedef, tip güvenliği, bileşen tasarımı, veri akışı ve state yönetimi arasında sağlam bir bağlantı kurmaktır.
            </p>

            <div className="learning-strip">
              <div>
                <strong>1. Kavramı tanı</strong>
                <span>Önce konunun React içindeki görevini ve neden gerekli olduğunu oku.</span>
              </div>
              <div>
                <strong>2. Kodla ilişkilendir</strong>
                <span>Yanındaki TSX örneğinde tiplerin, propsların ve hookların nasıl çalıştığını gör.</span>
              </div>
              <div>
                <strong>3. Pekiştir</strong>
                <span>Mini demo ve bilgi testiyle öğrendiğini kontrol et.</span>
              </div>
            </div>

            <div className="info-grid">
              <div className="info-card">
                <h4>Statik tip güvenliği</h4>
                <p>TypeScript, bileşene yanlış türde veri gönderildiğinde editör ve derleyici aşamasında uyarı verir. Böylece birçok hata kullanıcıya ulaşmadan yakalanır.</p>
              </div>
              <div className="info-card">
                <h4>Modüler bileşen düşüncesi</h4>
                <p>Her bileşen belirli bir sorumluluk üstlenir. Header gezinmeyi, CodeBlock kod gösterimini, QuizComponent ise öğrenme kontrolünü yönetir.</p>
              </div>
              <div className="info-card">
                <h4>Okunabilir veri sözleşmeleri</h4>
                <p><code>interface</code> ve <code>type</code> tanımları, ekip içinde "bu bileşen hangi veriyi bekliyor?" sorusuna doğrudan yanıt verir.</p>
              </div>
              <div className="info-card">
                <h4>Bakımı kolay mimari</h4>
                <p>Tipler merkezi tutulduğunda sekmeler, quiz soruları ve ortak bileşenler kontrollü biçimde büyütülebilir.</p>
              </div>
            </div>

            <div className="concept-panel">
              <h3>Bu çalışmada hangi sıra izleniyor?</h3>
              <p>Önce TSX söz dizimiyle bileşenin nasıl yazıldığını öğreniyorsun. Ardından props ile verinin bileşenler arasında nasıl taşındığını görüyorsun. Son bölümde ise kullanıcının tıklama, giriş yapma veya veri bekleme gibi hareketlerinin state ve hooks ile nasıl yönetildiğini inceliyorsun.</p>
            </div>
          </div>
        );
      case 'tsx-temel':
        return (
          <div className="tab-pane fade-in">
            <span className="section-kicker">Konu 1</span>
            <h2>TSX söz dizimi ve tip esasları</h2>
            <p>
              TSX, JSX yazımını TypeScript'in tip sistemiyle birleştirir. Görünüşte HTML'e benzeyen yapılar aslında JavaScript ifadeleridir; bu nedenle değişkenler, fonksiyonlar, props ve dönüş değerleri tip denetimine girer.
            </p>
            <div className="content-layout">
              <div className="text-block">
                <h3>Neden yalnızca JSX değil?</h3>
                <p>JSX ile yanlış props adı, eksik alan veya hatalı veri türü çoğu zaman uygulama çalışırken fark edilir. TSX ise bu hataları geliştirme anında görünür kılar ve bileşenin sınırlarını daha okunabilir hale getirir.</p>
                <ul className="lesson-list">
                  <li><strong>Props tipleri:</strong> Bileşenin hangi verileri kabul edeceği açıkça yazılır.</li>
                  <li><strong>Opsiyonel alanlar:</strong> <code>?</code> ile zorunlu olmayan props belirtilir.</li>
                  <li><strong>Daraltılmış değerler:</strong> <code>1 | 2 | 3</code> gibi union tiplerle kabul edilen seçenekler sınırlandırılır.</li>
                </ul>
                <div className="callout">
                  <strong>İpucu:</strong> Bir bileşenin dışarıdan aldığı veriyi tiplemek, o bileşenin kullanım kılavuzunu kodun içine yazmak gibidir.
                </div>
                <div className="example-box">
                  <h4>Dikkat edilmesi gereken nokta</h4>
                  <p>TSX içinde JavaScript ifadeleri süslü parantezle yazılır. Metin, sayı, koşul veya fonksiyon çağrısı kullanırken TypeScript bu ifadelerin beklenen tipe uyup uymadığını kontrol eder.</p>
                </div>
              </div>
              <CodeBlock language="tsx" code={tsxCodeSample} />
            </div>
          </div>
        );
      case 'props-mimari':
        return (
          <div className="tab-pane fade-in">
            <span className="section-kicker">Konu 2</span>
            <h2>Props yönetimi ve veri mimarisi</h2>
            <p>
              Props, React'te üst bileşenden alt bileşene veri aktarmanın temel yoludur. TypeScript ile bu veri akışı bir sözleşmeye dönüşür: hangi alanların geleceği, fonksiyonların hangi parametreleri alacağı ve geri bildirimlerin nasıl yapılacağı netleşir.
            </p>
            <div className="content-layout">
              <div className="text-block">
                <h3>Sağlam props tasarlama</h3>
                <p>İyi tasarlanmış props yapısı, bileşeni hem tekrar kullanılabilir hem de anlaşılır hale getirir. Karmaşık nesne dizileri, seçim fonksiyonları ve durum bilgileri aynı sözleşmede güvenle taşınabilir.</p>
                <ul className="lesson-list">
                  <li><strong>Primitive tipler:</strong> <code>string</code>, <code>number</code>, <code>boolean</code> gibi basit değerler.</li>
                  <li><strong>Nesne dizileri:</strong> Listeleme bileşenlerinde sık kullanılır.</li>
                  <li><strong>Callback props:</strong> Çocuk bileşenden üst bileşene olay bildirmek için kullanılır.</li>
                </ul>
                <div className="example-box">
                  <h4>Mini senaryo</h4>
                  <p>Bir öğrenci listesinde kartı seçen alt bileşen, seçilen öğrenciyi <code>onSelectStudent</code> fonksiyonuyla üst bileşene bildirir. Böylece veri tek yönde akar, karar merkezi üst bileşende kalır.</p>
                </div>
                <div className="callout">
                  <strong>Pratik kural:</strong> Bir props listesi çok kalabalık hale geliyorsa bileşenin birden fazla sorumluluk üstlenip üstlenmediğini kontrol etmek iyi bir refaktör sinyalidir.
                </div>
              </div>
              <CodeBlock language="tsx" code={propsCodeSample} />
            </div>
          </div>
        );
      case 'hooks-state':
        return (
          <div className="tab-pane fade-in">
            <span className="section-kicker">Konu 3</span>
            <h2>State kontrolü ve hooks mantığı</h2>
            <p>
              React uygulamaları kullanıcı etkileşimleriyle sürekli değişir. <code>useState</code>, <code>useEffect</code> ve benzeri hooks yapıları bu değişimi yönetir; TypeScript ise state'in beklenmeyen şekillere dönüşmesini engeller.
            </p>
            <div className="content-layout">
              <div className="text-block">
                <h3>Generic tür ataması</h3>
                <p>State başlangıç değeri yeterince açıklayıcı değilse <code>useState&lt;Type&gt;</code> kullanılır. Bu, daha sonra state güncellenirken yalnızca izin verilen veri biçimlerinin kullanılmasını sağlar.</p>
                <ul className="lesson-list">
                  <li><strong>Başlangıç değeri:</strong> State'in ilk şekli okunabilir olmalıdır.</li>
                  <li><strong>Durum seçenekleri:</strong> <code>'loading' | 'success' | 'error'</code> gibi union tipler arayüz durumlarını netleştirir.</li>
                  <li><strong>Effect bağımlılıkları:</strong> <code>useEffect</code> hangi değerler değişince çalışacağını açıkça belirtir.</li>
                </ul>

                <div className="mini-live-demo">
                  <h4>Canlı demo: Sayaç durumu</h4>
                  <p>Butona basıldığında state güncellenir ve React ilgili alanı yeniden render eder. Bu küçük örnek, form değerleri, filtreler ve oturum bilgileri gibi daha büyük durumların temelidir.</p>
                  <div className="counter-box">
                    <span>Değer: <strong>{demoCounter}</strong></span>
                    <button onClick={() => setDemoCounter((prev) => prev + 1)} type="button">Değeri yükselt</button>
                  </div>
                </div>
              </div>
              <CodeBlock language="tsx" code={hooksCodeSample} />
            </div>
          </div>
        );
      case 'interaktif-test':
        return (
          <div className="tab-pane fade-in">
            <span className="section-kicker">Pekiştirme</span>
            <h2>Edinilen bilgileri ölçme</h2>
            <p>
              Aşağıdaki kısa test, TSX, props ve hooks konularındaki temel kavramları kontrol etmek için hazırlandı. Her sorudan sonra doğru cevap ve kısa açıklama görünür; böylece yalnızca sonuç değil, öğrenme süreci de desteklenir.
            </p>
            <QuizComponent />
          </div>
        );
      default:
        return <div>Bölüm bulunamadı.</div>;
    }
  };

  return (
    <div className="app-viewport">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="app-main-content">
        <div className="page-container">
          {renderTabContent()}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;
