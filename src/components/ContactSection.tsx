import { UiCard, UiCardContent, UiCardHeader, UiCardTitle } from "@/components/ui"
import { UiButton } from "@/components/ui"
import { UiInput } from "@/components/ui"
import { UiTextarea } from "@/components/ui"
import { UiBadge } from "@/components/ui"
import { MapPin, Phone, Clock } from "lucide-react"

const locations = [
  {
    name: "Аквапарк Фристайл",
    address: "пр. Победителей, 120",
    phone: "+375 29 123-45-67",
    schedule: "Пн-Вс: 10:00-20:00",
    features: ["Детский бассейн", "Игровая зона", "Парковка"],
  },
  {
    name: "Бассейн на Харьковской",
    address: "ул. Харьковская, 8",
    phone: "+375 29 123-45-68",
    schedule: "Пн-Пт: 16:00-21:00, Сб-Вс: 10:00-18:00",
    features: ["25м бассейн", "Раздевалки", "Душевые"],
  },
]

export function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <UiBadge variant="outline" className="text-primary border-primary">
            Свяжитесь с нами
          </UiBadge>
          <h2 className="text-3xl lg:text-5xl font-serif font-bold text-foreground">Запишитесь на пробное занятие</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Оставьте заявку, и мы свяжемся с вами для записи на бесплатное пробное занятие
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <UiCard className="bg-card border-border">
              <UiCardHeader>
                <UiCardTitle className="text-2xl font-serif text-card-foreground">Заявка на пробное занятие</UiCardTitle>
              </UiCardHeader>
              <UiCardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-card-foreground">Имя родителя *</label>
                    <UiInput placeholder="Ваше имя" className="bg-input border-border" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-card-foreground">Телефон *</label>
                    <UiInput placeholder="+375 29 123-45-67" className="bg-input border-border" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-card-foreground">Имя ребенка *</label>
                    <UiInput placeholder="Имя ребенка" className="bg-input border-border" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-card-foreground">Возраст ребенка *</label>
                    <UiInput placeholder="5 лет" className="bg-input border-border" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-card-foreground">Предпочитаемая локация</label>
                  <select className="w-full p-3 bg-input border border-border rounded-md text-foreground">
                    <option>Аквапарк Фристайл</option>
                    <option>ул. Харьковская, 8</option>
                    <option>Любая</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-card-foreground">Дополнительная информация</label>
                  <UiTextarea
                    placeholder="Расскажите об опыте плавания ребенка, особенностях или пожеланиях..."
                    className="bg-input border-border min-h-[100px]"
                  />
                </div>

                <UiButton className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  Отправить заявку
                </UiButton>

                <p className="text-sm text-muted-foreground text-center">
                  Нажимая кнопку, вы соглашаетесь с обработкой персональных данных
                </p>
              </UiCardContent>
            </UiCard>
          </div>

          {/* Locations */}
          <div className="space-y-6">
            {locations.map((location, index) => (
              <UiCard key={index} className="bg-card border-border">
                <UiCardHeader>
                  <UiCardTitle className="text-lg font-serif text-card-foreground">{location.name}</UiCardTitle>
                </UiCardHeader>
                <UiCardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-card-foreground">{location.address}</span>
                    </div>

                    <div className="flex items-center space-x-3">
                      <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                      <a
                        href={`tel:${location.phone}`}
                        className="text-card-foreground hover:text-primary transition-colors"
                      >
                        {location.phone}
                      </a>
                    </div>

                    <div className="flex items-start space-x-3">
                      <Clock className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-card-foreground">{location.schedule}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-medium text-card-foreground">Удобства:</h4>
                    <div className="flex flex-wrap gap-2">
                      {location.features.map((feature, featureIndex) => (
                        <UiBadge key={featureIndex} variant="secondary" className="text-xs">
                          {feature}
                        </UiBadge>
                      ))}
                    </div>
                  </div>
                </UiCardContent>
              </UiCard>
            ))}

            {/* Quick contact */}
            <UiCard className="bg-primary text-primary-foreground">
              <UiCardContent className="p-6 text-center space-y-4">
                <h3 className="text-lg font-serif font-bold">Есть вопросы?</h3>
                <p className="text-primary-foreground/90">Звоните прямо сейчас!</p>
                <UiButton variant="secondary" className="w-full bg-white text-primary hover:bg-white/90">
                  <Phone className="mr-2 h-4 w-4" />
                  +375 29 123-45-67
                </UiButton>
              </UiCardContent>
            </UiCard>
          </div>
        </div>
      </div>
    </section>
  )
}
