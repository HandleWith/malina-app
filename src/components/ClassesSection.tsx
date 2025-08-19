import { Users, Clock, MapPin } from "lucide-react"
import { UiBadge, UiButton, UiCard, UiCardContent, UiCardDescription, UiCardHeader, UiCardTitle } from "./ui"
import Image from "next/image"

const classes = [
  {
    title: "Малыши (3-5 лет)",
    description: "Первое знакомство с водой в игровой форме. Преодоление страха воды и базовые навыки.",
    duration: "30 минут",
    groupSize: "4-6 детей",
    location: "Аквапарк Фристайл",
    price: "25 BYN",
    features: ["Игровая методика", "Родители могут присутствовать", "Специальные игрушки"],
    image: "./toddlers-swimming.png",
  },
  {
    title: "Дошкольники (5-7 лет)",
    description: "Изучение основных стилей плавания. Развитие координации и уверенности в воде.",
    duration: "45 минут",
    groupSize: "6-8 детей",
    location: "ул. Харьковская 8",
    price: "30 BYN",
    features: ["Кроль и брасс", "Прыжки в воду", "Подводное плавание"],
    image: "./preschool-swimming-lesson.png",
  },
  {
    title: "Школьники (7-12 лет)",
    description: "Совершенствование техники плавания всеми стилями. Подготовка к соревнованиям.",
    duration: "60 минут",
    groupSize: "8-10 детей",
    location: "ул. Харьковская 8",
    price: "35 BYN",
    features: ["Все стили плавания", "Техника поворотов", "Соревновательная подготовка"],
    image: "./children-competitive-swimming.png",
  },
]

export function ClassesSection() {
  return (
    <section id="classes" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <UiBadge variant="outline" className="text-primary border-primary">
            Наши программы
          </UiBadge>
          <h2 className="text-3xl lg:text-5xl font-serif font-bold text-foreground">Занятия для каждого возраста</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Мы разработали специальные программы обучения, учитывающие особенности развития детей разных возрастных
            групп
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {classes.map((classItem, index) => (
            <UiCard key={index} className="group hover:shadow-xl transition-all duration-300 border-border bg-card">
              <div className="relative overflow-hidden rounded-t-lg">
                <Image
                  src={classItem.image || "/placeholder.svg"}
                  alt={classItem.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4">
                  <UiBadge className="bg-primary text-primary-foreground">{classItem.price}</UiBadge>
                </div>
              </div>

              <UiCardHeader>
                <UiCardTitle className="text-xl font-serif text-card-foreground">{classItem.title}</UiCardTitle>
                <UiCardDescription className="text-muted-foreground">{classItem.description}</UiCardDescription>
              </UiCardHeader>

              <UiCardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-primary" />
                    <span className="text-muted-foreground">{classItem.duration}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4 text-primary" />
                    <span className="text-muted-foreground">{classItem.groupSize}</span>
                  </div>
                  <div className="flex items-center space-x-2 col-span-2">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span className="text-muted-foreground">{classItem.location}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-card-foreground">Что изучаем:</h4>
                  <ul className="space-y-1">
                    {classItem.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="text-sm text-muted-foreground flex items-center">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <UiButton className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  Записаться на занятие
                </UiButton>
              </UiCardContent>
            </UiCard>
          ))}
        </div>
      </div>
    </section>
  )
}
