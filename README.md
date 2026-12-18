# Survey Campaign Builder

## Project Overview

Survey Campaign Builder is a browser-based interface for configuring survey campaigns. The Content workspace lets users edit survey questions and page settings, the Styling workspace provides appearance controls, and the live mobile preview reflects the current configuration as it is edited.

## Features

- Add and remove dynamically generated survey questions, each with its own title, description, and options.
- Add options and remove them while keeping at least two options per question.
- Configure Additional Comments and mock conditional logic for each question.
- Set independent submit button text for each question.
- Configure an optional Thank You Page, including media upload, title, description, button text, and redirect URL.
- Customize appearance, typography, options, buttons, cross button, and Thank You Page styling.
- Preview survey questions and the optional Thank You Page in a mobile frame, with basic question navigation.

## Technology Stack

- React 19 and React DOM
- TypeScript
- Vite 6
- Tailwind CSS 4 with the `@tailwindcss/vite` plugin
- `lottie-react` for rendering Lottie JSON animations

## Installation

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm
- Git

Clone the repository and install its dependencies:

```bash
git clone https://github.com/MeenakshiThapliyal09/survey-campaign-builder.git
cd survey-campaign-builder
npm install
```

## Running Locally

Start the Vite development server:

```bash
npm run dev
```

Open the local URL printed in the terminal.

## Production Build

Create a production build:

```bash
npm run build
```

To serve the built files locally for preview:

```bash
npm run preview
```

## Project Structure

```text
survey-campaign-builder/
|-- src/
|   |-- App.tsx
|   |-- index.css
|   `-- main.tsx
|-- .gitignore
|-- index.html
|-- package.json
|-- package-lock.json
|-- tsconfig.json
`-- vite.config.ts
```

## Deployment

Live Demo: [https://survey-campaign-builder-drab.vercel.app](https://survey-campaign-builder-drab.vercel.app)

GitHub Repository: [https://github.com/MeenakshiThapliyal09/survey-campaign-builder](https://github.com/MeenakshiThapliyal09/survey-campaign-builder)

## Known Limitations

- Compressed `.lottie` files can be selected, but are not rendered in the preview.
- Custom uploaded cross icons retain their original colors.
