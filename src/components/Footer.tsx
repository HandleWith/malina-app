import { Waves, Phone, Mail, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and description */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Waves className="h-8 w-8 text-primary" />
              <span className="text-2xl font-serif font-bold text-card-foreground">The Swim</span>
            </div>
            <p className="text-muted-foreground">
              Профессиональная школа плавания для детей в Минске. Безопасное и радостное обучение плаванию с 2019 года.
            </p>
          </div>

          {/* Quick links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-card-foreground">Быстрые ссылки</h3>
            <ul className="space-y-2">
              <li>
                <a href="#classes" className="text-muted-foreground hover:text-primary transition-colors">
                  Занятия
                </a>
              </li>
              <li>
                <a href="#about" className="text-muted-foreground hover:text-primary transition-colors">
                  О нас
                </a>
              </li>
              <li>
                <a href="#testimonials" className="text-muted-foreground hover:text-primary transition-colors">
                  Отзывы
                </a>
              </li>
              <li>
                <a href="#contact" className="text-muted-foreground hover:text-primary transition-colors">
                  Контакты
                </a>
              </li>
            </ul>
          </div>

          {/* Contact info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-card-foreground">Контакты</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-primary" />
                <a href="tel:+375291234567" className="text-muted-foreground hover:text-primary transition-colors">
                  +375 29 123-45-67
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-primary" />
                <a href="mailto:info@theswim.by" className="text-muted-foreground hover:text-primary transition-colors">
                  info@theswim.by
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-primary mt-0.5" />
                <div className="text-muted-foreground">
                  <div>пр. Победителей, 120</div>
                  <div>ул. Харьковская, 8</div>
                </div>
              </li>
            </ul>
          </div>

          {/* Schedule */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-card-foreground">Режим работы</h3>
            <div className="space-y-2 text-muted-foreground">
              <div>
                <div className="font-medium">Аквапарк Фристайл:</div>
                <div>Пн-Вс: 10:00-20:00</div>
              </div>
              <div>
                <div className="font-medium">ул. Харьковская:</div>
                <div>Пн-Пт: 16:00-21:00</div>
                <div>Сб-Вс: 10:00-18:00</div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 text-center">
          <p className="text-muted-foreground">© 2024 The Swim. Все права защищены.</p>
        </div>
      </div>
    </footer>
  )
}
