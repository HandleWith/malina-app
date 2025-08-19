import { ArrowRight, Star } from "lucide-react"
import { UiButton } from "./ui"
import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-card to-background py-20 lg:py-32">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">Более 500 довольных родителей</span>
              </div>

              <h1 className="text-4xl lg:text-6xl font-serif font-bold text-foreground leading-tight">
                Научим вашего ребенка <span className="text-primary">плавать</span> с удовольствием
              </h1>

              <p className="text-lg text-muted-foreground leading-relaxed">
                Профессиональная школа плавания для детей в Минске. Индивидуальный подход, современные методики и
                безопасная среда для обучения в бассейне и аквапарке Фристайл.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <UiButton size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                Бесплатное пробное занятие
                <ArrowRight className="ml-2 h-5 w-5" />
              </UiButton>
              <UiButton size="lg" variant="outline" className="border-border hover:bg-muted bg-transparent">
                Посмотреть расписание
              </UiButton>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">5+</div>
                <div className="text-sm text-muted-foreground">лет опыта</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">500+</div>
                <div className="text-sm text-muted-foreground">учеников</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">2</div>
                <div className="text-sm text-muted-foreground">локации</div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/happy-children-swimming.png"
                alt="Дети учатся плавать с инструктором"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>

            {/* Floating elements */}
            <div className="absolute -top-6 -left-6 bg-secondary text-secondary-foreground p-4 rounded-full shadow-lg float-animation">
              <div className="text-center">
                <div className="text-lg font-bold">100%</div>
                <div className="text-xs">безопасность</div>
              </div>
            </div>

            <div
              className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-4 rounded-full shadow-lg float-animation"
              style={{ animationDelay: "2s" }}
            >
              <div className="text-center">
                <div className="text-lg font-bold">3-12</div>
                <div className="text-xs">лет</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
