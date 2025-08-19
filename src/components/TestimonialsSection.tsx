"use client"

import { useState } from "react"
import { UiCard, UiCardContent } from "@/components/ui"
import { UiBadge } from "@/components/ui"
import { UiButton } from "@/components/ui"
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react"
import Image from "next/image"

const testimonials = [
  {
    name: "Анна Петрова",
    childName: "Максим, 5 лет",
    rating: 5,
    text: "Максим боялся воды, но благодаря терпению и профессионализму инструкторов The Swim, теперь он с удовольствием плавает! Очень довольны результатом.",
    image: "/happy-mother-child.png",
  },
  {
    name: "Дмитрий Козлов",
    childName: "София, 7 лет",
    rating: 5,
    text: "Отличная школа! София научилась плавать всего за месяц. Инструкторы находят подход к каждому ребенку. Рекомендуем всем родителям!",
    image: "/father-daughter-pool.png",
  },
  {
    name: "Елена Сидорова",
    childName: "Артем, 4 года",
    rating: 5,
    text: "Замечательная атмосфера и профессиональные тренеры. Артем с нетерпением ждет каждое занятие. Спасибо за индивидуальный подход!",
    image: "/mother-son-smile.png",
  },
  {
    name: "Игорь Волков",
    childName: "Алиса, 8 лет",
    rating: 5,
    text: "Алиса занимается уже полгода и показывает отличные результаты. Планируем участвовать в соревнованиях. Очень благодарны команде The Swim!",
    image: "/proud-father-swimming-daughter.png",
  },
]

export function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section id="testimonials" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <UiBadge variant="outline" className="text-primary border-primary">
            Отзывы родителей
          </UiBadge>
          <h2 className="text-3xl lg:text-5xl font-serif font-bold text-foreground">Что говорят о нас родители</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Мы гордимся доверием родителей и успехами наших маленьких пловцов
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Main testimonial */}
          <UiCard className="bg-card border-border shadow-xl">
            <UiCardContent className="p-8 lg:p-12">
              <div className="flex items-center justify-between mb-8">
                <Quote className="h-12 w-12 text-primary/20" />
                <div className="flex">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                  ))}
                </div>
              </div>

              <blockquote className="text-xl lg:text-2xl text-card-foreground leading-relaxed mb-8 font-serif">
                {`"${testimonials[currentIndex].text}"`}
              </blockquote>

              <div className="flex items-center space-x-4">
                <Image
                  src={testimonials[currentIndex].image || "/placeholder.svg"}
                  alt={testimonials[currentIndex].name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold text-card-foreground">{testimonials[currentIndex].name}</div>
                  <div className="text-muted-foreground">Родитель {testimonials[currentIndex].childName}</div>
                </div>
              </div>
            </UiCardContent>
          </UiCard>

          {/* Navigation */}
          <div className="flex items-center justify-center space-x-4 mt-8">
            <UiButton
              variant="outline"
              size="icon"
              onClick={prevTestimonial}
              className="border-border hover:bg-muted bg-transparent"
            >
              <ChevronLeft className="h-4 w-4" />
            </UiButton>

            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentIndex ? "bg-primary" : "bg-border"
                  }`}
                />
              ))}
            </div>

            <UiButton
              variant="outline"
              size="icon"
              onClick={nextTestimonial}
              className="border-border hover:bg-muted bg-transparent"
            >
              <ChevronRight className="h-4 w-4" />
            </UiButton>
          </div>
        </div>

        {/* Thumbnail testimonials */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
          {testimonials.map((testimonial, index) => (
            <UiCard
              key={index}
              className={`cursor-pointer transition-all duration-300 ${
                index === currentIndex ? "ring-2 ring-primary bg-card" : "hover:shadow-md bg-card/50"
              }`}
              onClick={() => setCurrentIndex(index)}
            >
              <UiCardContent className="p-4">
                <div className="flex items-center space-x-3 mb-3">
                  <Image
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-medium text-sm text-card-foreground">{testimonial.name}</div>
                    <div className="text-xs text-muted-foreground">{testimonial.childName}</div>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2">{testimonial.text}</p>
              </UiCardContent>
            </UiCard>
          ))}
        </div>
      </div>
    </section>
  )
}
