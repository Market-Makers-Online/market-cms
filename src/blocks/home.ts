import type { Block } from 'payload'
import { Cta, SectionHeading } from './shared'

export const HomeBanner: Block = {
   slug: 'homeBanner',
   labels: {
      singular: 'Home Banner',
      plural: 'Home Banners',
   },
   fields: [
      {
         name: 'hero',
         label: 'Hero (first screen)',
         type: 'group',
         admin: {
            description: 'Text on the first screen, next to the featured course card. Leave a field empty to use the site default.',
         },
         fields: [
            {
               name: 'heading',
               type: 'text',
            },
            {
               name: 'description',
               type: 'textarea',
            },
            {
               name: 'instructorLine',
               type: 'text',
               admin: {
                  description: 'Short line under the learner count. Write {name} where the instructor name should appear, e.g. "Taught live by {name}".',
               },
            },
         ],
      },
      {
         name: 'title',
         label: 'Intro heading',
         type: 'text',
         required: true,
         admin: {
            description: 'Heading of the intro band below the hero.',
         },
      },
      {
         name: 'titleHighlight',
         type: 'text',
         required: true,
      },
      {
         name: 'subtitle',
         label: 'Intro text',
         type: 'textarea',
         admin: {
            description: 'Paragraph of the intro band below the hero.',
         },
      },
      {
         name: 'image',
         type: 'upload',
         relationTo: 'media',
         admin: {
            description: 'Only used as the hero picture when no course has a syllabus.',
         },
      },
      {
         name: 'featuredCourse',
         type: 'relationship',
         relationTo: 'courses',
         admin: {
            description: 'Course shown in the hero card. Leave empty to show the course enrolling soonest, or else the most popular.',
         },
      },
      Cta('primaryAction', 'Primary Action'),
      Cta('secondaryAction', 'Secondary Action'),
      {
         name: 'coursesSection',
         label: 'Courses section',
         type: 'group',
         admin: {
            description: 'Heading above the course cards. Leave a field empty to use the site default.',
         },
         fields: [
            {
               name: 'heading',
               type: 'text',
            },
            {
               name: 'subtitle',
               type: 'text',
            },
            {
               name: 'linkLabel',
               type: 'text',
            },
         ],
      },
      {
         name: 'instructorSection',
         label: 'Instructor section',
         type: 'group',
         admin: {
            description: 'The instructor name, photo and bio come from the course. Leave the heading empty to use the site default.',
         },
         fields: [
            {
               name: 'heading',
               type: 'text',
               admin: {
                  description: 'Write {name} where the instructor name should appear, e.g. "Taught live by {name}".',
               },
            },
         ],
      },
   ],
}

export const Feature: Block = {
   slug: 'feature',
   labels: {
      singular: 'Feature',
      plural: 'Features',
   },
   fields: [
      { ...SectionHeading },
      {
         name: 'features',
         type: 'array',
         required: true,
         fields: [
            {
               name: 'icon',
               type: 'upload',
               relationTo: 'media',
            },
            {
               name: 'title',
               type: 'text',
               required: true,
            },
            {
               name: 'description',
               type: 'textarea',
               required: true,
            },
         ],
      },
   ],
}

export const WhyChooseUs: Block = {
   slug: 'whyChooseUs',
   labels: {
      singular: 'Why Choose Us',
      plural: 'Why Choose Us Sections',
   },
   fields: [
      { ...SectionHeading },
      {
         name: 'image',
         type: 'upload',
         relationTo: 'media',
      },
      {
         name: 'points',
         type: 'array',
         required: true,
         fields: [
            {
               name: 'title',
               type: 'text',
               required: true,
            },
            {
               name: 'description',
               type: 'textarea',
            },
         ],
      },
   ],
}