import React, { useState } from 'react';
import { Smartphone, Users, Zap, TrendingUp, QrCode, Eye, ShoppingCart, Star, Check, ArrowRight } from 'lucide-react';
import { LeadForm } from '../components/LeadForm';

const Landing = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[rgb(17,17,19)]">
      {/* Header */}
      <header className="border-b border-[rgba(255,255,255,0.1)] sticky top-0 bg-[rgb(17,17,19)] z-50 backdrop-blur-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <QrCode className="w-8 h-8 text-[rgb(218,255,1)]" />
              <span className="text-2xl font-bold text-white">ARBite</span>
            </div>
            <button
              onClick={() => setIsFormOpen(true)}
              className="btn-primary"
            >
              Book a Demo
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="section relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in">
              <h1 className="display-lg text-white leading-tight">
                Menus That Come to{' '}
                <span className="text-[rgb(218,255,1)]">Life</span>
              </h1>
              <p className="body-lg text-[rgb(218,218,218)] max-w-xl">
                Let customers see the food before they order — using AR. Transform traditional menus into immersive 3D experiences.
              </p>
              <div className="flex gap-4 flex-wrap">
                <button
                  onClick={() => setIsFormOpen(true)}
                  className="btn-primary inline-flex items-center gap-2"
                >
                  Book a Free Demo
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button className="btn-secondary">
                  Watch Demo
                </button>
              </div>
              <div className="flex items-center gap-8 pt-4">
                <div>
                  <div className="text-3xl font-bold text-[rgb(218,255,1)]">500+</div>
                  <div className="text-sm text-[rgb(161,161,170)]">Restaurants</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-[rgb(218,255,1)]">98%</div>
                  <div className="text-sm text-[rgb(161,161,170)]">Satisfaction</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-[rgb(218,255,1)]">2M+</div>
                  <div className="text-sm text-[rgb(161,161,170)]">AR Views</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden border border-[rgba(255,255,255,0.1)] bg-[rgb(26,28,30)] p-8">
                <div className="flex flex-col items-center space-y-6">
                  <Smartphone className="w-32 h-32 text-[rgb(218,255,1)]" />
                  <div className="flex items-center gap-4">
                    <QrCode className="w-16 h-16 text-[rgb(0,149,255)]" />
                    <ArrowRight className="w-8 h-8 text-[rgb(161,161,170)]" />
                    <Eye className="w-16 h-16 text-[rgb(255,149,0)]" />
                  </div>
                  <p className="text-center text-[rgb(218,218,218)] text-lg">Scan → View in AR → Order</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="section bg-[rgb(26,28,30)]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="display-md text-white mb-4">Traditional Menus Are Holding Restaurants Back</h2>
            <p className="body-lg text-[rgb(218,218,218)] max-w-2xl mx-auto">
              Without visual confirmation, customers struggle to make ordering decisions
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Eye, title: 'Can\'t Visualize Food', desc: 'Text descriptions don\'t show what dishes really look like' },
              { icon: ShoppingCart, title: 'Order Confusion', desc: 'Customers receive dishes that don\'t meet expectations' },
              { icon: Star, title: 'Outdated Experience', desc: 'Traditional menus feel boring and uninspiring' },
              { icon: TrendingUp, title: 'Slow Decisions', desc: 'Customers take longer to choose without visual aids' }
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="feature-card text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[rgb(38,40,42)] mb-4">
                    <Icon className="w-8 h-8 text-[rgb(218,255,1)]" />
                  </div>
                  <h3 className="h3 text-white mb-2">{item.title}</h3>
                  <p className="body-md text-[rgb(161,161,170)]">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="section">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1739722275318-bd52d0c135fd?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwxfHxhdWdtZW50ZWQlMjByZWFsaXR5JTIwZm9vZHxlbnwwfHx8fDE3NjY3MzAzMjl8MA&ixlib=rb-4.1.0&q=85"
                alt="AR Food Experience"
                className="rounded-2xl w-full h-[400px] object-cover"
              />
            </div>
            <div className="space-y-6">
              <h2 className="display-md text-white">Upgrade to AR Menus with ARBite</h2>
              <p className="body-lg text-[rgb(218,218,218)]">
                Transform how customers interact with your menu using cutting-edge AR technology
              </p>
              <div className="space-y-4">
                {[
                  'Scan QR code on table or menu',
                  'View food in AR instantly on their phone',
                  'No app download required',
                  'Works on all modern smartphones'
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[rgb(218,255,1)] flex items-center justify-center mt-1">
                      <Check className="w-4 h-4 text-[rgb(17,17,19)]" />
                    </div>
                    <span className="body-md text-[rgb(218,218,218)]">{item}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => setIsFormOpen(true)}
                className="btn-primary inline-flex items-center gap-2 mt-4"
              >
                Get Started
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section bg-[rgb(26,28,30)]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="display-md text-white mb-4">How It Works</h2>
            <p className="body-lg text-[rgb(218,218,218)] max-w-2xl mx-auto">
              Simple 3-step process to revolutionize your restaurant experience
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: QrCode, title: 'Place QR Code', desc: 'Add QR codes to your tables or physical menus', step: '01' },
              { icon: Eye, title: 'Customer Scans', desc: 'Customers scan and instantly view food in AR', step: '02' },
              { icon: ShoppingCart, title: 'Order Confidently', desc: 'Customers order knowing exactly what they\'ll get', step: '03' }
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="relative">
                  <div className="feature-card text-center">
                    <div className="text-6xl font-bold text-[rgb(38,40,42)] mb-4">{item.step}</div>
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[rgb(38,40,42)] mb-4">
                      <Icon className="w-8 h-8 text-[rgb(218,255,1)]" />
                    </div>
                    <h3 className="h3 text-white mb-2">{item.title}</h3>
                    <p className="body-md text-[rgb(161,161,170)]">{item.desc}</p>
                  </div>
                  {idx < 2 && (
                    <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                      <ArrowRight className="w-8 h-8 text-[rgb(218,255,1)]" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="section">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="display-md text-white mb-4">Why Restaurants Love ARBite</h2>
            <p className="body-lg text-[rgb(218,218,218)] max-w-2xl mx-auto">
              Boost engagement, reduce confusion, and create memorable dining experiences
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Users,
                title: 'Higher Engagement',
                desc: 'Customers spend 3x more time exploring your menu',
                image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4'
              },
              {
                icon: Zap,
                title: 'Faster Decisions',
                desc: 'Visual confirmation speeds up ordering by 40%',
                image: 'https://images.unsplash.com/photo-1623073284788-0d846f75e329'
              },
              {
                icon: Check,
                title: 'Fewer Mistakes',
                desc: 'Reduce order confusion and customer complaints',
                image: 'https://images.unsplash.com/photo-1550367363-ea12860cc124'
              },
              {
                icon: Star,
                title: 'Premium Brand',
                desc: 'Stand out with cutting-edge technology',
                image: 'https://images.unsplash.com/photo-1541832676-9b763b0239ab'
              }
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="feature-card group">
                  <div className="relative h-48 -mx-8 -mt-8 mb-6 overflow-hidden rounded-t-2xl">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[rgb(38,40,42)] mb-4">
                    <Icon className="w-6 h-6 text-[rgb(218,255,1)]" />
                  </div>
                  <h3 className="h3 text-white mb-2">{item.title}</h3>
                  <p className="body-md text-[rgb(161,161,170)]">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="section bg-[rgb(26,28,30)]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="display-md text-white mb-4">Pricing Plans</h2>
            <p className="body-lg text-[rgb(218,218,218)] max-w-2xl mx-auto">
              Choose the perfect plan for your restaurant
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: 'Starter AR',
                price: 'PKR 5,000',
                period: '/month',
                features: ['Up to 20 menu items', 'Basic AR models', 'QR code generation', 'Email support'],
                popular: false
              },
              {
                name: 'Growth',
                price: 'PKR 12,000',
                period: '/month',
                features: ['Up to 50 menu items', 'Premium AR models', 'Custom branding', 'Analytics dashboard', 'Priority support'],
                popular: true
              },
              {
                name: 'Pro Restaurant',
                price: 'Custom',
                period: 'pricing',
                features: ['Unlimited menu items', 'Ultra-premium AR', 'Multi-location support', 'API access', 'Dedicated account manager'],
                popular: false
              }
            ].map((plan, idx) => (
              <div
                key={idx}
                className={`feature-card relative ${
                  plan.popular ? 'border-2 border-[rgb(218,255,1)] shadow-lg shadow-[rgba(218,255,1,0.2)]' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-[rgb(218,255,1)] text-[rgb(17,17,19)] px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className="text-center">
                  <h3 className="h2 text-white mb-2">{plan.name}</h3>
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-[rgb(218,255,1)]">{plan.price}</span>
                    <span className="text-[rgb(161,161,170)] ml-2">{plan.period}</span>
                  </div>
                  <ul className="space-y-3 mb-8 text-left">
                    {plan.features.map((feature, fidx) => (
                      <li key={fidx} className="flex items-start gap-2">
                        <Check className="w-5 h-5 text-[rgb(218,255,1)] flex-shrink-0 mt-0.5" />
                        <span className="body-md text-[rgb(218,218,218)]">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    onClick={() => setIsFormOpen(true)}
                    className={plan.popular ? 'btn-primary w-full' : 'btn-secondary w-full'}
                  >
                    Get Started
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="section">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="display-md text-white mb-4">Trusted by Modern Restaurants</h2>
            <p className="body-lg text-[rgb(218,218,218)] max-w-2xl mx-auto">
              Join hundreds of forward-thinking restaurants already using ARBite
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                name: 'Sarah Johnson',
                role: 'Owner, The Golden Fork',
                content: 'ARBite transformed our customer experience. Orders are up 35% and complaints are down to almost zero. Customers love seeing the food before ordering!',
                rating: 5
              },
              {
                name: 'Michael Chen',
                role: 'Manager, Urban Bistro',
                content: 'The AR menus are a game-changer. Our customers spend more time engaging with the menu and are more confident in their choices. Setup was incredibly easy!',
                rating: 5
              }
            ].map((testimonial, idx) => (
              <div key={idx} className="feature-card">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-[rgb(218,255,1)] fill-current" />
                  ))}
                </div>
                <p className="body-lg text-[rgb(218,218,218)] mb-6 italic">"{testimonial.content}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[rgb(38,40,42)] flex items-center justify-center">
                    <Users className="w-6 h-6 text-[rgb(218,255,1)]" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">{testimonial.name}</div>
                    <div className="text-sm text-[rgb(161,161,170)]">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Logo Section */}
          <div className="mt-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-50">
              {[1, 2, 3, 4].map((idx) => (
                <div key={idx} className="feature-card text-center py-8">
                  <div className="text-2xl font-bold text-[rgb(161,161,170)]">Restaurant {idx}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section bg-[rgb(26,28,30)]">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="display-md text-white">
              See It Before Your <span className="text-[rgb(218,255,1)]">Customers</span> Do
            </h2>
            <p className="body-lg text-[rgb(218,218,218)]">
              Join the future of restaurant technology. Book a free demo and see how AR menus can transform your business.
            </p>
            <button
              onClick={() => setIsFormOpen(true)}
              className="btn-primary inline-flex items-center gap-2"
            >
              Book a Free Demo
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[rgb(26,28,30)] border-t border-[rgba(255,255,255,0.1)] py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <QrCode className="w-8 h-8 text-[rgb(218,255,1)]" />
                <span className="text-2xl font-bold text-white">ARBite</span>
              </div>
              <p className="body-md text-[rgb(161,161,170)] mb-4">
                Transform traditional menus into immersive AR experiences.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-[rgb(161,161,170)] hover:text-[rgb(218,255,1)] transition-colors">Features</a></li>
                <li><a href="#" className="text-[rgb(161,161,170)] hover:text-[rgb(218,255,1)] transition-colors">Pricing</a></li>
                <li><a href="#" className="text-[rgb(161,161,170)] hover:text-[rgb(218,255,1)] transition-colors">Demo</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-[rgb(161,161,170)] hover:text-[rgb(218,255,1)] transition-colors">About</a></li>
                <li><a href="#" className="text-[rgb(161,161,170)] hover:text-[rgb(218,255,1)] transition-colors">Contact</a></li>
                <li><a href="#" className="text-[rgb(161,161,170)] hover:text-[rgb(218,255,1)] transition-colors">Privacy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-[rgba(255,255,255,0.1)] mt-8 pt-8 text-center">
            <p className="text-[rgb(161,161,170)] text-sm">
              © 2025 ARBite. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Lead Form Modal */}
      <LeadForm isOpen={isFormOpen} onClose={() => setIsFormOpen(false)} />
    </div>
  );
};

export default Landing;
