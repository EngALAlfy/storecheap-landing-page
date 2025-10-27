import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { 
  ShoppingCart, 
  TrendingUp, 
  Users, 
  Zap, 
  Shield, 
  Smartphone,
  Star,
  Check,
  ArrowLeft
} from "lucide-react";

const Index = () => {
  const features = [
    {
      icon: <ShoppingCart className="w-8 h-8" />,
      title: "إدارة المنتجات",
      description: "أضف وأدر منتجاتك بسهولة مع نظام إدارة متقدم"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "تحليلات متقدمة",
      description: "تتبع مبيعاتك وأداء متجرك بتقارير شاملة"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "إدارة العملاء",
      description: "احتفظ ببيانات عملائك وابنِ علاقات قوية معهم"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "سرعة فائقة",
      description: "متجر سريع ومتجاوب على جميع الأجهزة"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "أمان عالي",
      description: "حماية قصوى لبيانات متجرك وعملائك"
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "تطبيق موبايل",
      description: "أدر متجرك من أي مكان عبر تطبيق الجوال"
    }
  ];

  const pricing = [
    {
      name: "المبتدئ",
      price: "99",
      features: [
        "حتى 100 منتج",
        "دعم فني أساسي",
        "تقارير شهرية",
        "نطاق مجاني",
        "شهادة SSL"
      ],
      popular: false
    },
    {
      name: "المحترف",
      price: "299",
      features: [
        "منتجات غير محدودة",
        "دعم فني متقدم 24/7",
        "تقارير يومية",
        "نطاق مجاني",
        "شهادة SSL",
        "تكامل مع وسائل الدفع",
        "خصومات وعروض متقدمة"
      ],
      popular: true
    },
    {
      name: "المؤسسات",
      price: "799",
      features: [
        "كل مميزات المحترف",
        "دعم مخصص",
        "API متقدم",
        "متاجر متعددة",
        "تدريب مجاني",
        "مدير حساب مخصص"
      ],
      popular: false
    }
  ];

  const testimonials = [
    {
      name: "أحمد محمد",
      role: "صاحب متجر إلكترونيات",
      content: "أفضل منصة استخدمتها على الإطلاق. زادت مبيعاتي بنسبة 300% خلال 6 أشهر",
      rating: 5,
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmad"
    },
    {
      name: "فاطمة السعيد",
      role: "متجر أزياء",
      content: "سهولة في الاستخدام ودعم فني ممتاز. أنصح بها بشدة",
      rating: 5,
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Fatima"
    },
    {
      name: "خالد العمري",
      role: "متجر مستحضرات تجميل",
      content: "المنصة ساعدتني في تنظيم متجري وزيادة أرباحي بشكل ملحوظ",
      rating: 5,
      image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Khaled"
    }
  ];

  const successStories = [
    {
      store: "متجر التقنية الحديثة",
      growth: "450%",
      metric: "زيادة في المبيعات",
      period: "خلال 8 أشهر"
    },
    {
      store: "أزياء العصر",
      growth: "1200+",
      metric: "عميل جديد",
      period: "في السنة الأولى"
    },
    {
      store: "عالم الإكسسوارات",
      growth: "95%",
      metric: "رضا العملاء",
      period: "تقييم مستمر"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-primary">
              متجري
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="hover:text-primary transition-smooth">المميزات</a>
              <a href="#pricing" className="hover:text-primary transition-smooth">الأسعار</a>
              <a href="#testimonials" className="hover:text-primary transition-smooth">آراء العملاء</a>
              <a href="#success" className="hover:text-primary transition-smooth">قصص النجاح</a>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost">تسجيل الدخول</Button>
              <Button variant="hero">ابدأ الآن</Button>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            ابدأ متجرك الإلكتروني
            <br />
            <span className="text-primary">في دقائق معدودة</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            منصة سحابية متكاملة تمنحك كل ما تحتاجه لإطلاق وإدارة متجرك الإلكتروني بنجاح
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" variant="hero" className="text-lg px-8 py-6">
              ابدأ تجربتك المجانية
              <ArrowLeft className="mr-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6">
              شاهد العرض التوضيحي
            </Button>
          </div>
          <div className="mt-12 flex items-center justify-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-primary" />
              <span>بدون بطاقة ائتمان</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-primary" />
              <span>إعداد في 5 دقائق</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-primary" />
              <span>دعم فني 24/7</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">مميزات لا مثيل لها</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              كل ما تحتاجه لإدارة متجرك بكفاءة واحترافية
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card 
                key={index} 
                className="p-6 gradient-card border-border hover:shadow-card transition-smooth cursor-pointer"
              >
                <div className="text-primary mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">خطط تناسب الجميع</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              اختر الخطة المناسبة لحجم عملك
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {pricing.map((plan, index) => (
              <Card 
                key={index}
                className={`p-8 gradient-card border-border relative transition-smooth hover:scale-105 ${
                  plan.popular ? 'shadow-glow border-primary' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 right-1/2 translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-bold">
                    الأكثر شعبية
                  </div>
                )}
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-5xl font-bold text-primary">
                      {plan.price}
                    </span>
                    <span className="text-muted-foreground">ريال/شهرياً</span>
                  </div>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <Check className="w-5 h-5 text-primary flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  className="w-full"
                  variant={plan.popular ? 'hero' : 'outline'}
                >
                  ابدأ الآن
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">ماذا يقول عملاؤنا</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              آراء حقيقية من أصحاب متاجر ناجحة
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6 gradient-card border-border">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-foreground mb-6 leading-relaxed">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center gap-3">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full"
                  />
                  <div>
                    <div className="font-bold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories Section */}
      <section id="success" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">قصص نجاح ملهمة</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              أرقام حقيقية تعكس نجاح عملائنا
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {successStories.map((story, index) => (
              <Card 
                key={index} 
                className="p-8 gradient-card border-border text-center hover:shadow-card transition-smooth"
              >
                <h3 className="text-xl font-bold mb-6">{story.store}</h3>
                <div className="text-5xl font-bold text-primary mb-2">
                  {story.growth}
                </div>
                <div className="text-lg font-semibold mb-1">{story.metric}</div>
                <div className="text-sm text-muted-foreground">{story.period}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <Card className="p-12 gradient-card border-primary shadow-glow text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              جاهز لبدء رحلتك؟
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              انضم إلى آلاف التجار الناجحين واطلق متجرك اليوم
            </p>
            <Button size="lg" variant="hero" className="text-lg px-12 py-6">
              ابدأ تجربتك المجانية الآن
              <ArrowLeft className="mr-2 w-5 h-5" />
            </Button>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
            <div className="text-2xl font-bold text-primary mb-4">
              متجري
            </div>
              <p className="text-muted-foreground">
                منصتك الموثوقة لبناء متجر إلكتروني ناجح
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">المنتج</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#features" className="hover:text-primary transition-smooth">المميزات</a></li>
                <li><a href="#pricing" className="hover:text-primary transition-smooth">الأسعار</a></li>
                <li><a href="#" className="hover:text-primary transition-smooth">التحديثات</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">الشركة</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-smooth">من نحن</a></li>
                <li><a href="#" className="hover:text-primary transition-smooth">المدونة</a></li>
                <li><a href="#" className="hover:text-primary transition-smooth">وظائف</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">الدعم</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-smooth">مركز المساعدة</a></li>
                <li><a href="#" className="hover:text-primary transition-smooth">تواصل معنا</a></li>
                <li><a href="#" className="hover:text-primary transition-smooth">الشروط والأحكام</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-muted-foreground">
            <p>© 2024 متجري. جميع الحقوق محفوظة</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
