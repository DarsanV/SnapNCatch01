# CLIDS - Marketing Automation Intelligence Suite

**C**ampaign Generator | **L**ead Scorer | **I**nsights Chatbot | **D**ashboard | **S**entiment Tracker

A comprehensive marketing automation platform built with modern web technologies, designed to streamline marketing operations through AI-powered tools and intelligent automation.

![React](https://img.shields.io/badge/React-18.3.1-blue.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-blue.svg)
![Vite](https://img.shields.io/badge/Vite-5.4.19-purple.svg)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.17-cyan.svg)
![Radix UI](https://img.shields.io/badge/Radix_UI-Latest-orange.svg)

## 🚀 Features

### 📊 Dashboard
- Real-time analytics and performance metrics
- Visual data representation with charts and graphs
- Agent status monitoring and performance tracking
- Campaign overview and insights

### 📧 Campaign Generator
- AI-powered campaign creation
- Multi-channel campaign management
- Template-based content generation
- Performance optimization suggestions

### 🎯 Lead Scorer
- Intelligent lead qualification
- Scoring algorithms based on behavior and demographics
- Lead prioritization and segmentation
- Automated lead nurturing workflows

### 💬 Insights Chatbot
- Conversational AI for marketing insights
- Real-time data queries and analysis
- Natural language processing for queries
- Instant recommendations and suggestions

### 📝 Content Recommender
- AI-driven content suggestions
- Personalized content strategies
- Performance-based content optimization
- Multi-format content generation

### 📈 Sentiment Tracker
- Social media sentiment analysis
- Brand monitoring and reputation management
- Customer feedback analysis
- Trend identification and alerts

## 🛠️ Tech Stack

- **Frontend Framework**: React 18.3.1 with TypeScript
- **Build Tool**: Vite 5.4.19
- **Styling**: Tailwind CSS 3.4.17
- **UI Components**: Radix UI primitives with shadcn/ui
- **State Management**: React Query (TanStack Query)
- **Routing**: React Router DOM v6
- **Forms**: React Hook Form with Zod validation
- **Charts**: Recharts for data visualization
- **Icons**: Lucide React
- **Development**: ESLint, TypeScript, PostCSS

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **npm** (v8 or higher) - comes with Node.js
- **Git** - [Download here](https://git-scm.com/)

## ⚡ Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/DarsanV/SnapNCatch01.git
cd SnapNCatch01
```

### 2. Install Dependencies
```bash
npm install
# or if you prefer using bun
bun install
```

### 3. Start Development Server
```bash
npm run dev
# or
bun run dev
```

The application will be available at `http://localhost:5173`

### 4. Build for Production
```bash
npm run build
# or
bun run build
```

## 🖥️ Development

### Available Scripts

- **`npm run dev`** - Start development server with hot reload
- **`npm run build`** - Build for production
- **`npm run build:dev`** - Build for development environment
- **`npm run lint`** - Run ESLint for code quality checks
- **`npm run preview`** - Preview production build locally

### Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   └── Layout.jsx      # Main layout component
├── pages/              # Application pages/routes
│   ├── Auth.jsx        # Authentication page
│   ├── Dashboard.jsx   # Main dashboard
│   ├── CampaignGenerator.jsx
│   ├── Chatbot.jsx     # AI chatbot interface
│   ├── LeadScorer.jsx  # Lead scoring tool
│   ├── ContentRecommender.jsx
│   ├── SentimentTracker.jsx
│   └── Index.jsx       # Landing page
├── hooks/              # Custom React hooks
├── lib/                # Utility functions and configs
└── main.tsx           # Application entry point
```

## 🔐 Authentication

The application includes a simple authentication system:

1. Navigate to `/auth` to access the login page
2. Enter any email and password to authenticate
3. Authentication state is managed via localStorage
4. Protected routes require authentication

> **Note**: This is a demo authentication system. For production use, implement proper authentication with a backend service.

## 🎨 Customization

### Theming
The application uses `next-themes` for dark/light mode support. Theme switching is available in the UI.

### Styling
- Tailwind CSS for utility-first styling
- CSS variables for theme customization
- Responsive design with mobile-first approach

### Components
All UI components are built with Radix UI primitives and styled with Tailwind CSS. Components are located in `src/components/ui/` and can be customized as needed.

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

The built files will be in the `dist/` directory, ready for deployment.

### Deploy Options
- **Vercel**: Connect your GitHub repository for automatic deployments
- **Netlify**: Drag and drop the `dist` folder or connect via Git
- **GitHub Pages**: Use GitHub Actions for automated deployment
- **Docker**: Containerize for cloud deployment

### Environment Variables
Create a `.env` file for environment-specific configurations:

```env
VITE_API_URL=https://your-api-url.com
VITE_APP_TITLE="Your App Title"
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Style
- Follow the existing TypeScript and React patterns
- Use ESLint rules for code consistency
- Write descriptive commit messages
- Update documentation for new features

## 📝 Development Guidelines

### Adding New Features
1. Create new pages in `src/pages/`
2. Add routes in `src/App.jsx`
3. Update navigation components
4. Add corresponding UI components in `src/components/`

### State Management
- Use React Query for server state
- Use React hooks for local state
- Follow the existing patterns for data fetching

## 🐛 Troubleshooting

### Common Issues

**Port 5173 already in use:**
```bash
# Kill process using port 5173
npx kill-port 5173
# Or use a different port
npm run dev -- --port 3000
```

**Build fails:**
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

**TypeScript errors:**
```bash
npm run lint
# Fix any linting issues
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**DarsanV**

- GitHub: [@DarsanV](https://github.com/DarsanV)
- Repository: [SnapNCatch01](https://github.com/DarsanV/SnapNCatch01.git)

## 🙏 Acknowledgments

- [Radix UI](https://www.radix-ui.com/) for accessible UI components
- [shadcn/ui](https://ui.shadcn.com/) for beautiful component designs
- [Tailwind CSS](https://tailwindcss.com/) for utility-first styling
- [Vite](https://vitejs.dev/) for fast development experience
- [React](https://reactjs.org/) for the amazing framework

---

**Happy Marketing!** 🚀
