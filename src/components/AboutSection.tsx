import { CheckCircle, Award, Heart, Shield } from "lucide-react"
import { UiBadge } from "./ui"
import Image from "next/image"

const features = [
  {
    icon: Shield,
    title: "Безопасность превыше всего",
    description: "Сертифицированные инструкторы и современное оборудование для максимальной безопасности",
  },
  {
    icon: Heart,
    title: "Индивидуальный подход",
    description: "Учитываем особенности каждого ребенка и адаптируем программу под его потребности",
  },
  {
    icon: Award,
    title: "Проверенные методики",
    description: "Используем современные международные методики обучения плаванию для детей",
  },
]

const achievements = [
  "Более 500 детей научились плавать",
  "Сертифицированные инструкторы",
  "5 лет успешной работы",
  "Современное оборудование",
  "Индивидуальный подход к каждому",
  "Безопасная обучающая среда",
]

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <UiBadge variant="outline" className="text-primary border-primary">
                О школе The Swim
              </UiBadge>
              <h2 className="text-3xl lg:text-5xl font-serif font-bold text-foreground">
                Мы делаем обучение плаванию <span className="text-primary">безопасным и радостным</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                The Swim — это современная школа плавания для детей в Минске, где каждый ребенок может научиться плавать
                в комфортной и безопасной обстановке. Мы работаем с детьми от 3 до 12 лет, используя проверенные
                методики и индивидуальный подход.
              </p>
            </div>

            {/* Features */}
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image and achievements */}
          <div className="space-y-8">
            <div className="relative">
              <Image
                src="/swimming-lesson.png"
                alt="Инструктор обучает детей плаванию"
                className="w-full h-[400px] object-cover rounded-2xl shadow-xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
            </div>

            {/* Achievements */}
            <div className="bg-card p-6 rounded-2xl border border-border">
              <h3 className="text-xl font-serif font-bold text-card-foreground mb-4">Наши достижения</h3>
              <div className="grid grid-cols-1 gap-3">
                {achievements.map((achievement, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-card-foreground">{achievement}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
