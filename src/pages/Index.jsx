import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { ArrowRight, Bot, Mail, MessageSquare, Target, TrendingUp, Zap } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  const agents = [
    {
      name: "Campaign Generator",
      description: "Generate personalized multi-channel campaigns with AI-driven messaging",
      icon: Mail,
      color: "from-purple-500 to-blue-500",
      path: "/campaign-generator"
    },
    {
      name: "Insights Chatbot",
      description: "Get conversational explanations of your marketing KPIs and metrics",
      icon: MessageSquare,
      color: "from-blue-500 to-cyan-500",
      path: "/chatbot"
    },
    {
      name: "Lead Scorer",
      description: "Predict conversion likelihood with AI-powered lead scoring",
      icon: Target,
      color: "from-purple-500 to-pink-500",
      path: "/lead-scorer"
    },
    {
      name: "Content Recommender",
      description: "AI-driven content suggestions based on user behavior patterns",
      icon: Bot,
      color: "from-orange-500 to-red-500",
      path: "/content-recommender"
    },
    {
      name: "Sentiment Tracker",
      description: "Real-time social media sentiment analysis and brand monitoring",
      icon: TrendingUp,
      color: "from-green-500 to-emerald-500",
      path: "/sentiment-tracker"
    },
  ];

  return (
    <Layout>
      <div className="relative overflow-hidden">
        {/* Hero Section */}
        <section className="relative px-6 py-20 sm:px-12 lg:px-20">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />
          
          <div className="relative max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <Zap className="w-4 h-4" />
                AI Hackathon Minds 2025
              </div>
              
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                CLIDS Platform
                <br />
                Intelligence Suite
              </h1>
              
              <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-4">
                A multi-agent AI system revolutionizing marketing automation with 5 specialized agents 
                working in harmony to drive engagement, conversions, and insights.
              </p>
              
              <p className="text-sm text-muted-foreground mb-8">
                <strong>C</strong> - Campaign Generator | <strong>L</strong> - Lead Scorer | <strong>I</strong> - Insight Chatbot | <strong>D</strong> - Dashboard | <strong>S</strong> - Sentiment Tracker
              </p>
              
              <div className="flex items-center gap-4 justify-center">
                <Link to="/dashboard">
                  <Button size="lg" className="gap-2">
                    Launch Dashboard <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Agent Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-20">
              {agents.map((agent) => {
                const Icon = agent.icon;
                return (
                  <Link key={agent.name} to={agent.path}>
                    <div className="group relative bg-card rounded-2xl p-6 border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${agent.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      
                      <h3 className="text-xl font-semibold mb-2 text-card-foreground">
                        {agent.name}
                      </h3>
                      
                      <p className="text-muted-foreground text-sm">
                        {agent.description}
                      </p>
                      
                      <div className="mt-4 flex items-center text-primary text-sm font-medium group-hover:gap-2 transition-all">
                        Explore <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="px-6 py-20 sm:px-12 lg:px-20 bg-muted/30">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">Why Choose CLIDS?</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Multi-Agent Intelligence</h3>
                <p className="text-muted-foreground">5 specialized agents working together seamlessly</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center mx-auto mb-4">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Predictive Analytics</h3>
                <p className="text-muted-foreground">AI-powered insights for better decision making</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Real-Time Monitoring</h3>
                <p className="text-muted-foreground">Track sentiment and performance instantly</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Index;
