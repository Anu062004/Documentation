import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    'index',
    {
      type: 'category',
      label: 'Documentation',
      items: [
        'documentation/ai-logic',
        'documentation/routine-flow',
        'documentation/task-scheduling',
        'documentation/db-schema',
      ],
    },
  ],
};

export default sidebars;

