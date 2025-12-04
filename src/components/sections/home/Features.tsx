'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Code2, Zap, Shield, Rocket, ArrowRight, CheckCircle } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FEATURES = {
  title: 'Powerful Development Tools',
  subtitle: 'Everything you need to build, test, and deploy with confidence',
  description:
    'Streamline your development workflow with our comprehensive suite of testing and deployment tools designed for modern development teams.',
  ctaText: 'Start Building',
  ctaHref: '/get-started',
  features: [
    {
      icon: 'Code2',
      title: 'Smart Testing Suite',
      description:
        'Automated testing with intelligent coverage analysis and real-time feedback for faster development cycles.',
      benefits: ['99.9% uptime', 'Real-time monitoring', 'Automated rollbacks'],
    },
    {
      icon: 'Zap',
      title: 'Lightning Deployment',
      description:
        'Deploy to production in seconds with our optimized CI/CD pipeline and global edge network distribution.',
      benefits: ['Sub-second deploys', 'Global CDN', 'Zero-downtime updates'],
    },
    {
      icon: 'Shield',
      title: 'Enterprise Security',
      description:
        'Bank-grade security with end-to-end encryption, compliance monitoring, and threat detection.',
      benefits: ['SOC 2 compliant', '256-bit encryption', '24/7 monitoring'],
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    const icons = {
      Code2: Code2,
      Zap: Zap,
      Shield: Shield,
      Rocket: Rocket,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Code2;
    return <IconComponent className="h-8 w-8" />;
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="features" className="bg-background text-foreground py-24 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <Badge variant="secondary" className="mb-6 bg-primary/10 text-primary border-primary/20">
            <Rocket className="h-4 w-4 mr-2" />
            <span data-editable="badgeText">Developer Tools</span>
          </Badge>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            <span data-editable="title">{config.title}</span>
          </h2>

          <p className="text-xl sm:text-2xl text-muted-foreground mb-4 font-medium">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            <span data-editable="description">{config.description}</span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:gap-12 lg:grid-cols-3 mb-16">
          {config.features.map((feature, idx) => (
            <Card
              key={idx}
              className="group relative overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1"
            >
              <CardContent className="p-8">
                {/* Icon */}
                <div className="mb-6 relative">
                  <div className="inline-flex p-4 rounded-2xl bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors duration-300">
                    {getIcon(feature.icon)}
                  </div>
                  <div className="absolute inset-0 rounded-2xl bg-primary/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold mb-4 text-foreground">
                  <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                </h3>

                <p className="text-muted-foreground mb-6 leading-relaxed">
                  <span data-editable={`features[${idx}].description`}>{feature.description}</span>
                </p>

                {/* Benefits */}
                <ul className="space-y-3">
                  {feature.benefits.map((benefit, benefitIdx) => (
                    <li
                      key={benefitIdx}
                      className="flex items-center text-sm text-muted-foreground"
                    >
                      <CheckCircle className="h-4 w-4 text-primary mr-3 flex-shrink-0" />
                      <span data-editable={`features[${idx}].benefits[${benefitIdx}]`}>
                        {benefit}
                      </span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="inline-flex flex-col sm:flex-row gap-4 items-center justify-center p-8 rounded-3xl bg-gradient-to-r from-primary/5 to-primary/10 border border-primary/20">
            <div className="text-center sm:text-left">
              <p className="text-lg font-medium text-foreground mb-2">
                Ready to supercharge your development workflow?
              </p>
              <p className="text-muted-foreground">
                Join thousands of developers already using our platform.
              </p>
            </div>

            <Button
              size="lg"
              onClick={handleCTAClick}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              <span data-editable="ctaText">{config.ctaText}</span>
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
