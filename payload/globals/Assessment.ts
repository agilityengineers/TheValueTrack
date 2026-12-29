import type { GlobalConfig } from 'payload';
import { anyone, isLoggedIn } from '../access';
import { revalidatePaths } from '../hooks/revalidate';

// The readiness self-assessment (deck slides 12, 17 and 54). Each statement is
// answered yes or no; the score is the number of "yes" answers.
export const Assessment: GlobalConfig = {
  slug: 'assessment',
  label: 'Self-assessment',
  admin: {
    group: 'Content',
    description:
      'The statements visitors answer yes or no to, and how a score is described. Add, remove or reorder statements freely — scoring adjusts to the number of statements.',
  },
  access: {
    read: anyone,
    update: isLoggedIn,
  },
  fields: [
    {
      name: 'statements',
      type: 'array',
      required: true,
      minRows: 1,
      labels: { singular: 'Statement', plural: 'Statements' },
      admin: {
        description: 'Write each one so that “yes” is the good answer.',
      },
      fields: [{ name: 'text', label: 'Statement', type: 'text', required: true }],
    },
    {
      name: 'bands',
      label: 'Score bands',
      type: 'array',
      required: true,
      minRows: 1,
      labels: { singular: 'Band', plural: 'Bands' },
      admin: {
        description:
          'A score falls in the band with the highest “from” percentage it reaches. For example, 13 of 20 is 65%.',
      },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'label', type: 'text', required: true, admin: { width: '60%' } },
            {
              name: 'minPercent',
              label: 'From (% answered yes)',
              type: 'number',
              required: true,
              min: 0,
              max: 100,
              admin: { width: '40%' },
            },
          ],
        },
        {
          name: 'message',
          type: 'textarea',
          admin: { description: 'Optional. One or two sentences shown with this result.' },
        },
      ],
    },
  ],
  hooks: {
    afterChange: [({ req }) => revalidatePaths(req, ['/assessment/'])],
  },
};
