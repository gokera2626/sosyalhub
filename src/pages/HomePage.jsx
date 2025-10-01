
import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Calendar, 
  BarChart3, 
  Users, 
  Zap, 
  Check, 
  ArrowRight,
  Instagram,
  Twitter,
  Facebook,
  Linkedin
} from 'lucide-react';

const features = [
  {
    icon: Calendar,
    title: 'Post Zamanlama',
    description: 'İçeriklerinizi en uygun zamanlarda otomatik olarak paylaşın'
  },
  {
    icon: BarChart3,
    title: 'Detaylı Analitik',
    description: 'Performansınızı takip edin ve stratejinizi geliştirin'
  },
  {
    icon: Users,
    title: 'Çoklu Platform',
    description: 'Tüm sosyal medya hesaplarınızı tek yerden yönetin'
  },
  {
    icon: Zap,
    title: 'Ekip İşbirliği',
    description: 'Ekibinizle birlikte çalışın ve onay süreçlerini yönetin'
  }
];

const plans = [
  {
    name: 'Ücretsiz',
    price: '0',
    description: 'Bireysel kullanım için',
    features: [
      '3 sosyal medya hesabı',
      '10 zamanlanmış post',
      'Temel analitik',
      'Email destek'
    ]
  },
  {
    name: 'Pro',
    price: '29',
    description: 'Küçük işletmeler için',
    features: [
      '10 sosyal medya hesabı',
      'Sınırsız post',
      'Gelişmiş analitik',
      'Ekip işbirliği',
      'Öncelikli destek'
    ],
    popular: true
  },
  {
    name: 'İşletme',
    price: '99',
    description: 'Büyük ekipler için',
    features: [
      'Sınırsız hesap',
      'Sınırsız post',
      'Özel raporlar',
      'API erişimi',
      '7/24 destek'
    ]
  }
];

function HomePage() {
  return (
    <>
      <Helmet>
        <title>SocialHub - Sosyal Medya Yönetim Platformu</title>
        <meta name="description" content="Tüm sosyal medyalarınızı tek yerden yönetin. Post zamanlama, analitik ve ekip işbirliği özellikleriyle." />
      </Helmet>

      <div className="min-h-screen">
        {/* Header */}
        <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="container mx-auto px-4 h-16 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">SocialHub</span>
            </div>
            
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-sm font-medium hover:text-primary transition-colors">
                Özellikler
              </a>
              <a href="#pricing" className="text-sm font-medium hover:text-primary transition-colors">
                Fiyatlandırma
              </a>
              <Link to="/login" className="text-sm font-medium hover:text-primary transition-colors">
                Giriş Yap
              </Link>
              <Link to="/register">
                <Button>Ücretsiz Dene</Button>
              </Link>
            </nav>
          </div>
        </header>

        {/* Hero Section */}
        <section className="py-20 px-4">
          <div className="container mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Tüm sosyal medyalarınızı{' '}
                <span className="gradient-text">tek yerden yönetin</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                İçerik planlaması, zamanlama ve analitik özellikleriyle sosyal medya stratejinizi bir üst seviyeye taşıyın.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <Link to="/register">
                  <Button size="lg" className="gradient-bg hover:opacity-90">
                    Ücretsiz Başla
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </Link>
                <Link to="/login">
                  <Button size="lg" variant="outline">
                    Giriş Yap
                  </Button>
                </Link>
              </div>

              <div className="flex justify-center items-center space-x-8 text-muted-foreground">
                <Instagram className="w-8 h-8" />
                <Twitter className="w-8 h-8" />
                <Facebook className="w-8 h-8" />
                <Linkedin className="w-8 h-8" />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20 px-4 bg-muted/50">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Güçlü özelliklerle donatılmış
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Sosyal medya yönetiminizi kolaylaştıran profesyonel araçlar
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="text-center h-full">
                    <CardHeader>
                      <div className="w-12 h-12 gradient-bg rounded-lg flex items-center justify-center mx-auto mb-4">
                        <feature.icon className="w-6 h-6 text-white" />
                      </div>
                      <CardTitle className="text-xl">{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base">
                        {feature.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="py-20 px-4">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Size uygun planı seçin
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                İhtiyaçlarınıza göre esnek fiyatlandırma seçenekleri
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {plans.map((plan, index) => (
                <motion.div
                  key={plan.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className={`relative h-full ${plan.popular ? 'border-primary shadow-lg' : ''}`}>
                    {plan.popular && (
                      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                        <span className="gradient-bg text-white px-4 py-1 rounded-full text-sm font-medium">
                          En Popüler
                        </span>
                      </div>
                    )}
                    
                    <CardHeader className="text-center">
                      <CardTitle className="text-2xl">{plan.name}</CardTitle>
                      <div className="mt-4">
                        <span className="text-4xl font-bold">₺{plan.price}</span>
                        <span className="text-muted-foreground">/ay</span>
                      </div>
                      <CardDescription className="text-base mt-2">
                        {plan.description}
                      </CardDescription>
                    </CardHeader>
                    
                    <CardContent className="space-y-4">
                      <ul className="space-y-3">
                        {plan.features.map((feature) => (
                          <li key={feature} className="flex items-center">
                            <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                            <span className="text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                      
                      <Link to="/register" className="block">
                        <Button 
                          className={`w-full ${plan.popular ? 'gradient-bg hover:opacity-90' : ''}`}
                          variant={plan.popular ? 'default' : 'outline'}
                        >
                          Başla
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t py-12 px-4">
          <div className="container mx-auto">
            <div className="grid md:grid-cols-4 gap-8">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
                    <Zap className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xl font-bold gradient-text">SocialHub</span>
                </div>
                <p className="text-muted-foreground text-sm">
                  Sosyal medya yönetiminizi profesyonel seviyeye taşıyın.
                </p>
              </div>
              
              <div>
                <span className="font-semibold mb-4 block">Ürün</span>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><a href="#" className="hover:text-foreground transition-colors">Özellikler</a></li>
                  <li><a href="#" className="hover:text-foreground transition-colors">Fiyatlandırma</a></li>
                  <li><a href="#" className="hover:text-foreground transition-colors">API</a></li>
                </ul>
              </div>
              
              <div>
                <span className="font-semibold mb-4 block">Destek</span>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><a href="#" className="hover:text-foreground transition-colors">Yardım Merkezi</a></li>
                  <li><a href="#" className="hover:text-foreground transition-colors">İletişim</a></li>
                  <li><a href="#" className="hover:text-foreground transition-colors">Durum</a></li>
                </ul>
              </div>
              
              <div>
                <span className="font-semibold mb-4 block">Şirket</span>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li><a href="#" className="hover:text-foreground transition-colors">Hakkımızda</a></li>
                  <li><a href="#" className="hover:text-foreground transition-colors">Blog</a></li>
                  <li><a href="#" className="hover:text-foreground transition-colors">Kariyer</a></li>
                </ul>
              </div>
            </div>
            
            <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
              <p>&copy; 2024 SocialHub. Tüm hakları saklıdır.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}

export default HomePage;
